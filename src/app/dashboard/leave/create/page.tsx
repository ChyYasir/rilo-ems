import React from "react";
import { LeaveForm } from "@/features/leave/component/create";

const CreateLeavePage = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Leave Request</h1>
      <LeaveForm />
    </div>
  );
};

export default CreateLeavePage;
