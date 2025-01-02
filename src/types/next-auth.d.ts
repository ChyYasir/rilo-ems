export enum UserRole {
  ADMIN = "admin",
  HR = "hr",
  EMPLOYEE = "employee"
}

declare module "next-auth" {
  interface User {
    role: UserRole;
  }
  
  interface Session {
    user: User & {
      role: UserRole;
    };
  }
} 