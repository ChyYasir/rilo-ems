"use client";

import { useState } from "react";
import { EmployeesTable } from "./components/employees-table";
import { AddEmployeeModal } from "./components/add-employee-modal";
import { Employee } from "./types/employee";

// This is just demo data - in a real app, this would come from an API
const demoEmployees: Employee[] = [
  {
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
  },
  {
    id: "7827367",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "7827367",
    department: "Engineering",
    team: "Backend",
    jobTitle: "Senior Developer",
    employmentStatus: "Full Time",
    joiningDate: "2022-06-15",
    currency: "USD",
    baseSalary: 6000,
    benefit: 1200,
    totalSalary: 7200,
    reportingManagerId: "MGR001",
  },
  // Add more demo employees as needed
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(demoEmployees);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleDelete = (ids: string[]) => {
    setEmployees((prev) => prev.filter((emp) => !ids.includes(emp.id)));
  };

  const handleAdd = (newEmployee: Employee) => {
    setEmployees((prev) => [...prev, newEmployee]);
  };

  return (
    <div className="container mx-auto py-6">
      <h1 className="mb-6 text-2xl font-bold">Employees</h1>
      <EmployeesTable
        employees={employees}
        onDelete={handleDelete}
        onAddClick={() => setIsAddModalOpen(true)}
      />
      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAdd}
      />
    </div>
  );
}
