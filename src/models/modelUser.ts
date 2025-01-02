import { generateUniqueEmployeeId } from "@/lib/utils";
import mongoose from "mongoose";
import { customAlphabet } from "nanoid";

const generateEmployeeId = customAlphabet("1234567890", 6);
const generatePassword = () => Math.random().toString(36).slice(-8);

export type UserRole = "hr" | "employee" | "accountant";
export type EmployeeStatus = "Full-Time" | "Part-Time";

export interface IUser {
  _id: mongoose.Types.ObjectId;
  employeeId: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  department?: string;
  jobTitle?: string;
  joiningDate?: Date;
  salary?: number;
  employeeStatus?: EmployeeStatus;
  reportingManagerId?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    employeeId: {
      type: String,
      unique: true,
      required: true,
      default: () => generateEmployeeId(),
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["hr", "employee", "accountant"],
      default: "employee",
    },
    phone: String,
    department: String,
    jobTitle: String,
    joiningDate: Date,
    salary: Number,
    employeeStatus: {
      type: String,
      enum: ["Full-Time", "Part-Time"],
    },
    reportingManagerId: String,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Pre-save middleware to generate unique employee ID
userSchema.pre("save", async function (next) {
  if (!this.employeeId) {
    this.employeeId = await generateUniqueEmployeeId(this.constructor);
  }
  next();
});

const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
export { generatePassword };
