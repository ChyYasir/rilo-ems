"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Employee } from "../types/employee";
import { EditEmploymentInfoModal } from "./edit-employment-info-modal";
import { Pencil } from "lucide-react";

interface EmployeeProfileProps {
  employee: Employee;
  onUpdate: (updatedEmployee: Employee) => void;
}

export function EmployeeProfile({ employee, onUpdate }: EmployeeProfileProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-2xl font-bold">Employee Profile</h1>

      {/* Personal Information */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Personal Information</h2>
        </div>
        <div className="rounded-lg border p-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Name
                </label>
                <p className="mt-1">{employee.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">ID</label>
                <p className="mt-1">{employee.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Email
                </label>
                <p className="mt-1">{employee.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Emergency Contact
                </label>
                <p className="mt-1">
                  {employee.emergencyContact || "Not provided"}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Phone
                </label>
                <p className="mt-1">{employee.phone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Present Address
                </label>
                <p className="mt-1">
                  {employee.presentAddress || "Not provided"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Permanent Address
                </label>
                <p className="mt-1">
                  {employee.permanentAddress || "Not provided"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Gender
                </label>
                <p className="mt-1">{employee.gender || "Not provided"}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Date of Birth
                </label>
                <p className="mt-1">{employee.dob || "Not provided"}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Blood Group
                </label>
                <p className="mt-1">{employee.bloodGroup || "Not provided"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Employment Information */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Employment Information</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditModalOpen(true)}
          >
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </div>
        <div className="rounded-lg border p-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Employee ID
                </label>
                <p className="mt-1">{employee.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Department
                </label>
                <p className="mt-1">{employee.department}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Team
                </label>
                <p className="mt-1">{employee.team}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Job Title
                </label>
                <p className="mt-1">{employee.jobTitle}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Date of Joining
                </label>
                <p className="mt-1">
                  {new Date(employee.joiningDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Employment Status
                </label>
                <p className="mt-1">{employee.employmentStatus}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Reporting Manager
                </label>
                <p className="mt-1">{employee.reportingManagerId}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Information */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Payment Information</h2>
        <div className="rounded-lg border p-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Bank Name
                </label>
                <p className="mt-1">{employee.bankName || "Not provided"}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Branch
                </label>
                <p className="mt-1">{employee.branch || "Not provided"}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Account No
                </label>
                <p className="mt-1">{employee.accountNo || "Not provided"}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  TIIN
                </label>
                <p className="mt-1">{employee.tiin || "Not provided"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Salary Information */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Salary Information</h2>
        <div className="rounded-lg border p-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Currency
                </label>
                <p className="mt-1">{employee.currency}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Base Salary
                </label>
                <p className="mt-1">{employee.baseSalary.toLocaleString()}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Benefit
                </label>
                <p className="mt-1">{employee.benefit.toLocaleString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Total Salary
                </label>
                <p className="mt-1">{employee.totalSalary.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditEmploymentInfoModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        employee={employee}
        onUpdate={onUpdate}
      />
    </div>
  );
}
