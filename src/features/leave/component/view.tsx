"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchLeaveById } from "../server/actions/getLeaves";
import { useSession } from "next-auth/react";
import type { Leave } from "../types/leave";

interface Employee {
  name?: string;
  email?: string;
  jobTitle?: string;
  department?: string;
}

export default function ViewRequest() {
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const [leaveData, setLeaveData] = useState<Leave | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeaveData = async () => {
      try {
        const leaveId = searchParams.get("id");
        if (!leaveId) {
          setError("Leave ID not found");
          return;
        }
        const response = await fetchLeaveById(leaveId);
        if (response.success && response.data) {
          setLeaveData(response.data);
        } else {
          setError(response.error || "Failed to fetch leave data");
        }
      } catch (error) {
        setError("Failed to fetch leave data");
      } finally {
        setLoading(false);
      }
    };

    fetchLeaveData();
  }, [searchParams]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error || !leaveData) {
    return <div>Error: {error || "Failed to load leave details"}</div>;
  }

  const employeeData = (leaveData.employeeId || {}) as Employee;

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Leave Request Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Employee Name</p>
              <p className="font-medium">{employeeData.name || "N/A"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{employeeData.email || "N/A"}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Job Title</p>
              <p className="font-medium">{employeeData.jobTitle || "N/A"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="font-medium">{employeeData.department || "N/A"}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Leave Type</p>
              <p className="font-medium">{leaveData.leaveType}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Duration Type</p>
              <p className="font-medium">{leaveData.durationType}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Start Date</p>
              <p className="font-medium">
                {new Date(leaveData.startDate).toLocaleDateString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">End Date</p>
              <p className="font-medium">
                {new Date(leaveData.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-medium">{leaveData.duration} days</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="font-medium">{leaveData.status}</p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Reason</p>
            <p className="font-medium">{leaveData.reason}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Submitted To</p>
              <p className="font-medium">{leaveData.submittedTo || "N/A"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Requested On</p>
              <p className="font-medium">
                {leaveData.requestedOn
                  ? new Date(leaveData.requestedOn).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
