"use server";

import Leave from "../models/leave";
import { connectToDatabase } from "../utils/db";
import { revalidatePath } from "next/cache";

export async function createLeave(data: {
  employeeId: string;
  leaveType: string;
  durationType: string;
  startDate: Date;
  endDate: Date;
  duration: number;
  reason: string;
  submittedTo: string;
  department: string;
  requestMessage?: string;
}) {
  try {
    await connectToDatabase();

    // Create leave with the string value of reportingManagerId
    const leave = await Leave.create({
      ...data,
      employeeId: data.employeeId,
      submittedTo: data.submittedTo,
      status: "Pending",
    });

    const plainLeave = JSON.parse(JSON.stringify(leave));

    revalidatePath("/dashboard/leave");
    return { success: true, data: plainLeave };
  } catch (error) {
    console.error("Leave creation error:", error);
    return { success: false, error: "Failed to create leave request" };
  }
}
