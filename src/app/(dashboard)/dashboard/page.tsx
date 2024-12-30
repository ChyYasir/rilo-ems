"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

interface DashboardStats {
  totalEmployees?: number;
  pendingLeaves?: number;
  pendingBills?: number;
  todayAttendance?: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({});
  const [userRole, setUserRole] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    // Decode token to get user role
    const payload = JSON.parse(atob(token.split(".")[1]));
    setUserRole(payload.role);

    // Fetch dashboard stats based on role
    // For now, using mock data
    if (payload.role === "hr") {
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
  }, [router]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Welcome to Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {userRole === "hr" && (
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
