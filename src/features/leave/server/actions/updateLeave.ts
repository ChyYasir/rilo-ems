"use server";

import Leave from "../models/leave";
import { connectToDatabase } from "../utils/db";
import { revalidatePath } from "next/cache";

export async function updateLeaveStatus(
  leaveId: string,
  status: "Approved" | "Rejected",
  message: string
) {
  try {
    await connectToDatabase();
    const updateData = {
      status,
      ...(status === "Approved"
        ? { approvalMessage: message, approvedOn: new Date() }
        : { rejectionMessage: message, rejectedOn: new Date() }),
    };

    const leave = await Leave.findByIdAndUpdate(leaveId, updateData, {
      new: true,
    });
    revalidatePath("/dashboard/leave");
    return { success: true, data: leave };
  } catch (error) {
    return { success: false, error: "Failed to update leave status" };
  }
}
