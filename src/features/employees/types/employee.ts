export type UserRole = "hr" | "employee" | "accountant";
export type EmployeeStatus = "Full-Time" | "Part-Time";
export type Currency = "USD" | "BDT";
export type Team =
  | "Frontend"
  | "Backend"
  | "DevOps"
  | "Design"
  | "Product"
  | "Management";
export type Department =
  | "Engineering"
  | "Marketing"
  | "Sales"
  | "Finance"
  | "HR"
  | "Operations";
export type EmploymentStatus = "Full-Time" | "Part-Time";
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

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  team: string;
  jobTitle: string;
  joiningDate: string | Date;
  currency: string;
  baseSalary: number;
  benefits: number;
  totalSalary: number;
  employmentStatus: EmploymentStatus;
  reportingManagerId: string;
  reportingManagerName?: string;
  reportingManagerJobTitle?: string;
  reportingManagerDepartment?: string;
  reportingManagerTeam?: string;
  emergencyContact?: string;
  presentAddress?: string;
  permanentAddress?: string;
  dob?: string;
  bankName?: string;
  accountNo?: string;
  branch?: string;
  tiin?: string;
  photo?: string;
  gender?: Gender;
  bloodGroup?: BloodGroup;
}

export interface EmployeeTableFilters {
  department?: Department;
  status?: EmploymentStatus;
  jobTitle?: string;
}

export interface EmployeeTableSort {
  field: "id" | "name" | "joiningDate";
  direction: "asc" | "desc";
}
