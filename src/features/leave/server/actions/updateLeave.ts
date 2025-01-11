"use server";

import Leave from "../models/leave";
import connectDB from "@/lib/db";
import { revalidatePath, revalidateTag } from "next/cache";
import User from "@/models/modelUser";

export async function updateLeaveStatus(
  leaveId: string,
  status: "Approved" | "Rejected",
  message: string,
  leaveType: string
) {
  try {
    await connectDB();

    // First find the leave to get employeeId
    const leave = await Leave.findById(leaveId).lean();

    if (!leave) {
      return { success: false, error: "Leave not found" };
    }

    const updateData = {
      status,
      message,
      leaveType,
      checkedOn: new Date(),
    };

    // Update the leave
    const updatedLeave = await Leave.findByIdAndUpdate(
      leaveId,
      { $set: updateData },
      { new: true }
    ).lean();

    if (!updatedLeave) {
      return { success: false, error: "Failed to update leave" };
    }

    // Get employee details using employeeId string
    const employee = await User.findOne({ employeeId: leave.employeeId })
      .select("name email jobTitle department -_id")
      .lean();

    // Format the response
    const formattedLeave = {
      ...updatedLeave,
      employeeId: employee || null,
    };

    revalidatePath("/dashboard/leave");
    revalidateTag(`employee-leaves-${leave.employeeId}`);

    return { success: true, data: JSON.parse(JSON.stringify(formattedLeave)) };
  } catch (error) {
    console.error("Update error:", error);
    return { success: false, error: "Failed to update leave status" };
  }
}
