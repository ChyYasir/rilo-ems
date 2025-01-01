import connectDB from "@/lib/db";
import Holiday from "@/features/calendar/server/models/holidayModel";

export async function getHolidays() {
  await connectDB(); // Ensure DB connection is made
  const holidays = await Holiday.find().lean();
  return holidays;
}
