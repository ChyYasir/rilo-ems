export interface Leave {
  _id: string;
  employeeId: {
    name: string;
    email: string;
    jobTitle: string;
    department: string;
  };
  leaveType: "Paid" | "Sick" | "Non-Paid";
  durationType: "Full Day" | "Half Day";
  startDate: Date;
  endDate: Date;
  duration: number;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  requestMessage?: string;
  approvalMessage?: string;
  rejectionMessage?: string;
  submittedTo: {
    name: string;
  };
  requestedOn: Date;
  approvedOn?: Date;
  rejectedOn?: Date;
}
