import mongoose from "mongoose";

export type Gender = "Male" | "Female" | "Other";
export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export type EmployeeStatus = "Full-Time" | "Part-Time";
export type Team = "Frontend" | "Backend" | "DevOps" | "Design" | "Product" | "Management";
export type Currency = "BDT" | "USD";
export type UserRole = "hr" | "employee" | "accountant";

// Base interfaces for data storage
export interface PersonalInfo {
  name: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: Date;
  gender: Gender;
  bloodGroup: BloodGroup;
  image?: string;
}

export interface EmployeeInfo {
  employeeId: string;
  jobTitle: string;
  department: string;
  team: Team;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
  joiningDate: Date;
}

export interface PaymentInfo {
  baseSalary: number;
  benefits: number;
  totalSalary: number;
  currency: Currency;
  bankDetails: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin: string;
}

// Form data interfaces (for client-side handling)
export interface PersonalInfoFormData {
  name: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: BloodGroup;
  image?: string;
}

export interface EmployeeInfoFormData {
  employeeId: string;
  jobTitle: string;
  department: string;
  team: Team;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
  joiningDate: string;
}

export interface PaymentInfoFormData {
  bankDetails: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin: string;
}

// Database types
export interface PlainUser {
  _id: mongoose.Types.ObjectId;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  emergencyContact?: string;
  presentAddress?: string;
  permanentAddress?: string;
  dateOfBirth?: Date;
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
    bankName?: string;
    branchName?: string;
    accountNumber?: string;
  };
  tin?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// Response types
export interface UserResponse {
  _id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: BloodGroup;
  image?: string;
  role: UserRole;
  jobTitle: string;
  department: string;
  team?: Team;
  joiningDate: string;
  baseSalary: number;
  benefits: number;
  totalSalary: number;
  currency: Currency;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
  bankDetails?: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileData {
  personalInfo: PersonalInfo;
  employeeInfo: EmployeeInfo;
  paymentInfo: PaymentInfo;
}

export interface ProfileFormData {
  personalInfo: PersonalInfoFormData;
  employeeInfo: EmployeeInfoFormData;
  paymentInfo: PaymentInfoFormData;
}

export interface ProfileUpdateResponse {
  success: boolean;
  message: string;
  data?: UserResponse;
}

export interface ProfileState {
  personalInfo: PersonalInfoFormData;
  employeeInfo: EmployeeInfoFormData;
  paymentInfo: PaymentInfoFormData;
  loading: boolean;
  error?: string;
} 