import connectDB from "@/lib/db";
import Holiday from "../models/holidayModel";

export async function deleteHoliday({ date }: { date: string }) {
  await connectDB(); // Ensure the database is connected

  const existingHoliday = await Holiday.findOne({ date });
  if (existingHoliday) {
    await existingHoliday.deleteOne();
    return "Holiday deleted successfully";
  } else {
    return "The date is not a holiday";
  }
}
