import { Document } from "mongoose";

export type UserRole = "hr" | "employee" | "accountant";
export type EmployeeStatus = "Full-Time" | "Part-Time";

export interface IUser extends Document {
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
