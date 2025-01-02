"use server";

import Leave from "../models/leave";
import connectDB from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deleteLeave(leaveId: string) {
  try {
    await connectDB();
    await Leave.findByIdAndDelete(leaveId);
    revalidatePath("/dashboard/leave");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to delete leave request" };
  }
}
