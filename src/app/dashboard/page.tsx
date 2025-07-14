"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DashboardStats {
  totalEmployees?: number;
  pendingLeaves?: number;
  pendingBills?: number;
  todayAttendance?: number;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<DashboardStats>({});
  // console.log("database", process.env.MONGODB_URI)
  // console.log("secret",process.env.NEXTAUTH_SECRET)
  useEffect(() => {
    // Fetch dashboard stats based on role
    if (session?.user?.role === "hr") {
      setStats({
        totalEmployees: 150,
        pendingLeaves: 5,
        pendingBills: 3,
        todayAttendance: 142,
      });
    } else {
      setStats({
        pendingLeaves: 1,
        pendingBills: 2,
      });
    }
  }, [session]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Welcome to Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {session?.user?.role === "hr" && (
          <>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Employees
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalEmployees}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Today&apos;s Attendance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stats.todayAttendance}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Leave Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingLeaves}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Bills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingBills}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
