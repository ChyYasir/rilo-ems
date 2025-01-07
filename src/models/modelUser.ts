import { generateUniqueEmployeeId } from "@/lib/utils";
import mongoose from "mongoose";
import { customAlphabet } from "nanoid";
import { 
  PersonalInfo, 
  EmployeeInfo, 
  PaymentInfo 
} from "@/features/settings/types/profile";

const generateEmployeeId = customAlphabet("1234567890", 6);
const generatePassword = () => Math.random().toString(36).slice(-8);

export type UserRole = "hr" | "employee" | "accountant";

export interface IUser extends PersonalInfo, Omit<EmployeeInfo, 'employeeId'>, PaymentInfo {
  _id: mongoose.Types.ObjectId;
  employeeId: string;
  email: string;
  password: string;
  role: UserRole;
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
    // Personal Info
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    emergencyContact: { type: String },
    presentAddress: { type: String },
    permanentAddress: { type: String },
    dateOfBirth: { type: Date },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },
    image: String,

    // Role
    role: {
      type: String,
      enum: ["hr", "employee", "accountant"],
      default: "employee",
    },

    // Employee Info
    jobTitle: { type: String, required: true },
    department: { type: String, required: true },
    team: {
      type: String,
      enum: ["Frontend", "Backend", "DevOps", "Design", "Product", "Management"],
    },
    joiningDate: { type: Date, required: true },
    employeeStatus: {
      type: String,
      enum: ["Full-Time", "Part-Time"],
      required: true,
    },
    reportingManagerId: { type: String, required: true },

    // Payment Info
    baseSalary: { type: Number, required: true },
    benefits: { type: Number, required: true, default: 0 },
    totalSalary: {
      type: Number,
      required: true,
      default: function (this: IUser) {
        return this.baseSalary + this.benefits;
      },
    },
    currency: {
      type: String,
      enum: ["BDT", "USD"],
      default: "BDT",
      required: true,
    },
    bankDetails: {
      bankName: String,
      branchName: String,
      accountNumber: String,
    },
    tin: String,

    // Status
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Pre-save middleware to generate unique employee ID
userSchema.pre("save", async function (next) {
  if (!this.employeeId) {
    this.employeeId = await generateUniqueEmployeeId(this.constructor as typeof User);
  }
  next();
});

// Add middleware to update totalSalary when baseSalary or benefits change
userSchema.pre("save", function (next) {
  if (this.isModified("baseSalary") || this.isModified("benefits")) {
    this.totalSalary = this.baseSalary + this.benefits;
  }
  next();
});

const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
export { generatePassword };
