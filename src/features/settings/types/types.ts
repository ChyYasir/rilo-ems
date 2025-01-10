import mongoose, { Document } from "mongoose";

// Company Types
export interface CompanyInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxId: string;
  description?: string;
  totalDepartments: number;
  totalTeams: number;
}

export interface SerializedDepartment {
  _id: string;
  name: string;
  departmentId: string;
  numberOfTeams: number;
  numberOfEmployees: number;
}

export interface SerializedTeam {
  _id: string;
  name: string;
  teamId: string;
  departmentId: string;
  numberOfEmployees: number;
}

export interface DeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemType: "department" | "team";
  itemName: string;
}

export interface DeleteDialogState {
  isOpen: boolean;
  itemType: "department" | "team";
  itemId: string;
  itemName: string;
}

export interface ApiError {
  message: string;
}

// Profile Types
export type Gender = "Male" | "Female" | "Other";
export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
export type EmployeeStatus = "Full-Time" | "Part-Time";
export type Team = "Frontend" | "Backend" | "DevOps" | "Design" | "Product" | "Management";
export type Currency = "BDT" | "USD";
export type UserRole = "hr" | "employee" | "accountant";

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

// SMTP Types
export interface SmtpConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  fromEmail: string;
  fromName: string;
  sslEnabled: boolean;
}

export interface SmtpSettingsDocument extends Document, SmtpConfig {
  createdAt: Date;
  updatedAt: Date;
}

export interface SmtpSettingsResponse {
  success: boolean;
  message?: string;
  data?: SmtpSettingsDocument;
}

export interface SmtpTestResponse {
  success: boolean;
  message: string;
}

export interface SmtpSettingsState {
  settings: SmtpConfig | null;
  loading: boolean;
  error?: string;
  testLoading?: boolean;
  testError?: string;
}

// Notification Types
export interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
}

export interface NotificationSettingsDocument extends Document {
  userId: string;
  settings: NotificationSetting[];
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationSettingsResponse {
  success: boolean;
  message: string;
  data?: NotificationSetting[];
}

export interface UpdateNotificationSettingsResponse {
  success: boolean;
  message: string;
}

export interface NotificationSettingsState {
  settings: NotificationSetting[];
  loading: boolean;
  error?: string;
}

// Security Types
export interface SecuritySettings {
  twoFactorEnabled: boolean;
  lastPasswordChange: Date;
  lastLoginAttempt: Date;
  failedLoginAttempts: number;
  accountLocked: boolean;
}

export interface SecurityResponse {
  success: boolean;
  message?: string;
  data?: SecuritySettings;
}

export interface PasswordChangeRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordChangeResponse {
  success: boolean;
  message: string;
} 