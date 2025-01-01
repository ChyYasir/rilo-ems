import { Schema, model, models } from "mongoose";

const leaveSchema = new Schema(
  {
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    leaveType: {
      type: String,
      enum: ["Paid", "Sick", "Non-Paid"],
      required: true,
    },
    durationType: {
      type: String,
      enum: ["Full Day", "Half Day"],
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    reason: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    requestMessage: String,
    approvalMessage: String,
    rejectionMessage: String,
    submittedTo: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    requestedOn: {
      type: Date,
      default: Date.now,
    },
    approvedOn: Date,
    rejectedOn: Date,
  },
  {
    timestamps: true,
  }
);

const Leave = models.Leave || model("Leave", leaveSchema);
export default Leave;
