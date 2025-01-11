"use client";

import ApprovalShow from "@/features/leave/component/approval_show";
import RejectionShow from "@/features/leave/component/rejection_show";
import ViewRequest from "@/features/leave/component/view";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchLeaveById } from "@/features/leave/server/actions/getLeaves";
import type { Leave } from "@/features/leave/types/leave";

export default function DetailsPage() {
  const searchParams = useSearchParams();
  const [leaveData, setLeaveData] = useState<Leave | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const leaveId = searchParams.get("id");
      if (!leaveId) {
        setError("Leave ID not found");
        return;
      }

      const response = await fetchLeaveById(leaveId);
      if (response.success) {
        setLeaveData(response.data);
      } else {
        setError(response.error || "Failed to fetch leave data");
      }
      setLoading(false);
    };

    fetchData();
  }, [searchParams]);

  if (loading) return <div>Loading...</div>;
  if (error || !leaveData) return <div>Error: {error}</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="rounded-lg border shadow-sm">
        <h2 className="text-2xl font-semibold tracking-tight p-6 border-b">
          Request Details
        </h2>
        <ViewRequest />
      </div>

      {leaveData.status === "Approved" && (
        <div className="rounded-lg border text-card-foreground shadow-sm">
          <ApprovalShow leaveData={leaveData} />
        </div>
      )}

      {leaveData.status === "Rejected" && (
        <div className="rounded-lg border text-card-foreground shadow-sm">
          <RejectionShow leaveData={leaveData} />
        </div>
      )}
    </div>
  );
}
