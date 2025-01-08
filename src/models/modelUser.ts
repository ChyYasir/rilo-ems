import { generateUniqueEmployeeId } from "@/lib/utils";
import mongoose from "mongoose";
import { customAlphabet } from "nanoid";

const generateEmployeeId = customAlphabet("1234567890", 6);
const generatePassword = () => Math.random().toString(36).slice(-8);

export type UserRole = "hr" | "employee" | "accountant";
export type EmployeeStatus = "Full-Time" | "Part-Time";
export type Gender = "Male" | "Female" | "Other";
export type BloodGroup =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-";
export type Currency = "BDT" | "USD";
export type Team =
  | "Frontend"
  | "Backend"
  | "DevOps"
  | "Design"
  | "Product"
  | "Management";

export interface PersonalInfo {
  name: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: Date;
  gender: Gender;
  bloodGroup: BloodGroup;
}

export interface EmployeeInfo {
  jobTitle: string;
  department: string;
  team: Team;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
}

export interface PaymentInfo {
  bankDetails: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin: string;
}

export interface IUser {
  _id: mongoose.Types.ObjectId;
  employeeId: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: Date;
  gender: Gender;
  bloodGroup: BloodGroup;
  image?: string;
  role: UserRole;
  jobTitle: string;
  department?: string;
  team?: Team;
  joiningDate: Date;
  baseSalary: number;
  benefits: number;
  totalSalary: number;
  currency: Currency;
  employeeStatus: EmployeeStatus;
  reportingManagerId?: string;
  bankDetails?: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin?: string;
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
    role: {
      type: String,
      enum: ["hr", "employee", "accountant"],
      default: "employee",
    },
    jobTitle: { type: String, required: true },
    department: { type: String, required: true },
    team: {
      type: String,
      enum: [
        "Frontend",
        "Backend",
        "DevOps",
        "Design",
        "Product",
        "Management",
      ],
    },
    joiningDate: { type: Date, required: true },
    baseSalary: { type: Number, required: true },
    benefits: { type: Number, required: true, default: 0 },
    totalSalary: {
      type: Number,
      required: true,
      default: function (this: any) {
        return this.baseSalary + this.benefits;
      },
    },
    currency: {
      type: String,
      enum: ["BDT", "USD", "EUR", "GBP"],
      default: "BDT",
      required: true,
    },
    employeeStatus: {
      type: String,
      enum: ["Full-Time", "Part-Time"],
      required: true,
    },
    reportingManagerId: { type: String, required: true },
    bankDetails: {
      bankName: String,
      branchName: String,
      accountNumber: String,
    },
    tin: String,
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
