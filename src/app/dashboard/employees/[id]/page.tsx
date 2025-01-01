"use client";

import { useState } from "react";
import { EmployeeProfile } from "./employee-profile";
import { Employee } from "../types/employee";

// In a real app, this would be fetched from an API using the ID from params
const demoEmployee: Employee = {
  id: "7827366",
  name: "Iqbal Hasan",
  email: "iqbal.hasan@example.com",
  phone: "7827366",
  department: "Engineering",
  team: "Frontend",
  jobTitle: "Developer",
  employmentStatus: "Full Time",
  joiningDate: "2023-01-01",
  currency: "USD",
  baseSalary: 5000,
  benefit: 1000,
  totalSalary: 6000,
  reportingManagerId: "MGR001",
  emergencyContact: "+1234567890",
  presentAddress: "123 Main St, City",
  permanentAddress: "456 Oak St, Town",
  dob: "1990-01-01",
  gender: "Male",
  bloodGroup: "O+",
  bankName: "Example Bank",
  accountNo: "1234567890",
  branch: "Main Branch",
  tiin: "TIN123456",
};

export default function EmployeeProfilePage() {
  const [employee, setEmployee] = useState<Employee>(demoEmployee);

  const handleUpdate = (updatedEmployee: Employee) => {
    // In a real app, this would be an API call
    console.log("Updating employee:", updatedEmployee);
    setEmployee(updatedEmployee);
  };

  return (
    <div className="container mx-auto">
      <EmployeeProfile employee={employee} onUpdate={handleUpdate} />
    </div>
  );
}
