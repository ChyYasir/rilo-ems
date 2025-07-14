"use client";

import { useSession } from "next-auth/react";
import TodaysAttendance from "@/features/attendance/components/todaysAttendance/todaysAttendance";

export default function TodaysAttendancePage() {
  const { data: session } = useSession();

  if (!session || session.user.role !== "hr") {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-violet-900">Today's Attendance</h1>
      <TodaysAttendance />
    </div>
  );
}
