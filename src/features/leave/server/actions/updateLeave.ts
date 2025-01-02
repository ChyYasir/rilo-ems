"use server";

import Leave from "../models/leave";
import { connectToDatabase } from "../utils/db";
import { revalidatePath, revalidateTag } from "next/cache";
import User from "@/models/modelUser";

export async function updateLeaveStatus(
  leaveId: string,
  status: "Approved" | "Rejected",
  message: string,
  leaveType: string
) {
  try {
    await connectToDatabase();
    const leave = await Leave.findById(leaveId);

    if (!leave) {
      return { success: false, error: "Leave not found" };
    }

    const updateData = {
      $set: {
        status,
        message,
        leaveType,
        checkedOn: new Date(),
      },
    };

    const updatedLeave = await Leave.findByIdAndUpdate(leaveId, updateData, {
      new: true,
    })
      .populate({
        path: "employeeId",
        model: User,
        select: "name email jobTitle department -_id",
      })
      .populate({
        path: "submittedTo",
        model: User,
        select: "name -_id",
      })
      .lean();

    revalidatePath("/dashboard/leave");
    revalidateTag(`employee-leaves-${leave.employeeId}`);

    return { success: true, data: JSON.parse(JSON.stringify(updatedLeave)) };
  } catch (error) {
    console.error("Update error:", error);
    return { success: false, error: "Failed to update leave status" };
  }
}
