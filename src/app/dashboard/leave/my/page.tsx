import LeaveHistory from "@/features/leave/component/history";
import React from "react";

const AllHistoryPage = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Leave Request</h1>
      <LeaveHistory />
    </div>
  );
};

export default AllHistoryPage;
