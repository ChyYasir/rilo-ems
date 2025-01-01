export type Department =
  | "Engineering"
  | "Marketing"
  | "Sales"
  | "Finance"
  | "HR"
  | "Operations";
export type Team =
  | "Frontend"
  | "Backend"
  | "DevOps"
  | "Design"
  | "Product"
  | "Management";
export type Currency = "USD" | "BDT";
export type EmploymentStatus =
  | "Full Time"
  | "Part Time"
  | "Contract"
  | "On Leave";

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: Department;
  team: Team;
  jobTitle: string;
  joiningDate: string;
  currency: Currency;
  baseSalary: number;
  benefit: number;
  totalSalary: number;
  employmentStatus: EmploymentStatus;
  reportingManagerId: string;
  emergencyContact?: string;
  presentAddress?: string;
  permanentAddress?: string;
  dob?: string;
  gender?: "Male" | "Female" | "Other";
  bloodGroup?: string;
  bankName?: string;
  accountNo?: string;
  branch?: string;
  tiin?: string;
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
