"use client";

import React from 'react';
import { useSession } from "next-auth/react";
import CheckIn from '@/features/attendance/components/myAttendance/checkIn';
import CheckOut from '@/features/attendance/components/myAttendance/checkOut';
import MyAttendanceTable from '@/features/attendance/components/myAttendance/myAttendanceTable';
import { Card, CardContent } from "@/components/ui/card";

export default function MyAttendancePage() {
  const { data: session } = useSession();

  if (!session) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-violet-900">My Attendance</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6">
            <CheckIn />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <CheckOut />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Attendance History</h2>
        <MyAttendanceTable />
      </div>
    </div>
  );
}
