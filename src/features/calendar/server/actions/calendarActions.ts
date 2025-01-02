"use server"

import { Session, AuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import Holiday from "../models/holidayModel";
import { ApiResponse } from "@/lib/api/api-response";
import { getHolidaysAction } from "../db/getHolidays";

async function checkHRAccess() {
  const session = await getServerSession(authConfig as AuthOptions);
  if (!session?.user?.role || session.user.role !== "hr") {
    throw new Error("Unauthorized: Only HR can perform this action");
  }
}

export async function createHolidayAction({ date, occasion }: { date: string; occasion: string }) {
  try {
    await checkHRAccess();
    await connectDB();
    const existingHoliday = await Holiday.findOne({ date });
    if (existingHoliday) {
      existingHoliday.occasion = occasion;
      await existingHoliday.save();
    } else {
      const newHoliday = new Holiday({ date, occasion });
      await newHoliday.save();
    }
    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Failed to create holiday" 
    };
  }
}

export async function deleteHolidayAction({ date }: { date: string }) {
  try {
    await checkHRAccess();
    await connectDB();
    const existingHoliday = await Holiday.findOne({ date });
    if (existingHoliday) {
      await existingHoliday.deleteOne();
      return { success: true, message: "Holiday deleted successfully" };
    }
    return { success: false, message: "Holiday not found" };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Failed to delete holiday" 
    };
  }
}
