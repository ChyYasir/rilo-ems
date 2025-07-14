import { UserRole, EmployeeStatus } from "@/types/user";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface RegisterResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
  };
  credentials: {
    employeeId: string;
    password: string;
  };
}

export interface AddEmployeeFormData {
  name: string;
  email: string;
  phone: string;
  department: string;
  jobTitle: string;
  joiningDate: Date;
  salary: string;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
}
