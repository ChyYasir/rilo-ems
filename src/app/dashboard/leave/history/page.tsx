import React from "react";
import LeaveHistory from "@/features/leave/component/history";

const LeaveHistoryPage = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Leave Request</h1>
      <LeaveHistory />
    </div>
  );
};

export default LeaveHistoryPage;
