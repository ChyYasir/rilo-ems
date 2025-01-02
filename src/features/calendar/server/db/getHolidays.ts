"use server"

import connectDB from "@/lib/db";
import Holiday from "@/features/calendar/server/models/holidayModel";

export async function getHolidaysAction() {
  try {
    await connectDB();
    const holidays = await Holiday.find().lean();
    return { 
      success: true, 
      data: holidays.map(holiday => ({
        date: holiday.date,
        occasion: holiday.occasion
      }))
    };
  } catch (error) {
    return { success: false, error: "Failed to fetch holidays" };
  }
}
