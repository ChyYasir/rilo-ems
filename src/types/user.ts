import { Document } from "mongoose";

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
export type Currency = "BDT" | "USD" | "EUR" | "GBP";

export interface IUser extends Document {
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

export interface UserData {
  name: string;
  email: string;
  role: UserRole;
  image?: string;
}

export interface RegisterEmployeeData {
  name: string;
  email: string;
  phone?: string;
  department?: string;
  jobTitle?: string;
  joiningDate?: Date;
  salary?: number;
  employeeStatus?: EmployeeStatus;
  reportingManagerId?: string;
}
