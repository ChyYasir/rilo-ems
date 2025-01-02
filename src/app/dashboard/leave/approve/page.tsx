import RequestList from "@/features/leave/component/list";
import React from "react";

const AllRequestPage = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Leave Request</h1>
      <RequestList />
    </div>
  );
};

export default AllRequestPage;
