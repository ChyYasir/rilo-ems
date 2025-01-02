"use client";

import { useState, useEffect } from "react";
import { EmployeeProfile } from "@/features/employees/components/employee-profile";
import { Employee } from "@/features/employees/types/employee";
import { getEmployee } from "@/features/employees/server/actions/getEmployee";
import { useParams } from "next/navigation";

export default function EmployeeProfilePage() {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const params = useParams();
  const employeeId = params.id as string;

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const result = await getEmployee(employeeId);
        if (result.success && result.data) {
          setEmployee(result.data);
        } else {
          console.error("Failed to fetch employee:", result.error);
        }
      } catch (error) {
        console.error("Error fetching employee:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployee();
  }, [employeeId]);

  const handleUpdate = (updatedEmployee: Employee) => {
    setEmployee(updatedEmployee);
  };

  if (isLoading) {
    return <div className="container mx-auto p-6">Loading...</div>;
  }

  if (!employee) {
    return <div className="container mx-auto p-6">Employee not found</div>;
  }

  return (
    <div className="container mx-auto">
      <EmployeeProfile employee={employee} onUpdate={handleUpdate} />
    </div>
  );
}
