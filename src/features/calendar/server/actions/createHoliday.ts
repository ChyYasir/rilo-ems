import connectDB from "@/lib/db";
import Holiday from "../models/holidayModel";

export async function createHoliday({ date, occasion }: { date: string; occasion: string }) {
  await connectDB(); // Ensure the database is connected

  const existingHoliday = await Holiday.findOne({ date });
  if (existingHoliday) {
    // Update existing holiday
    existingHoliday.occasion = occasion;
    await existingHoliday.save();
  } else {
    // Create a new holiday
    const newHoliday = new Holiday({ date, occasion });
    await newHoliday.save();
  }
}
