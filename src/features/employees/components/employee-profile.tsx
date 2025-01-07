"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Employee } from "../types/employee";
import { EditEmploymentInfoModal } from "./edit-employment-info-modal";
import {
  Pencil,
  Mail,
  Phone,
  Calendar,
  Droplet,
  DollarSign,
  Wallet,
  Gift,
  CircleDollarSign,
  UserCircle,
  Building2,
  Users,
  Briefcase,
  CalendarDays,
  BadgeCheck,
  Hash,
} from "lucide-react";

interface EmployeeProfileProps {
  employee: Employee;
  onUpdate: (updatedEmployee: Employee) => void;
}

export function EmployeeProfile({ employee, onUpdate }: EmployeeProfileProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-8">Employee Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Information Card */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-semibold mb-6">Basic Information</h2>

          <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 rounded-full bg-gray-100 mb-4 overflow-hidden">
              {employee.photo ? (
                <img
                  src={employee.photo}
                  alt={`${employee.name}'s photo`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <UserCircle className="w-20 h-20 text-gray-400" />
                </div>
              )}
            </div>
            <h3 className="text-xl font-medium">{employee.name}</h3>
            <p className="text-gray-500 text-sm">ID: {employee.id}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Mail className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Email</p>
                <p className="text-gray-900">{employee.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Phone className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Phone</p>
                <p className="text-gray-900">{employee.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Date of Birth
                </p>
                <p className="text-gray-900">
                  {employee.dob || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Droplet className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Blood Group</p>
                <p className="text-gray-900">
                  {employee.bloodGroup || "Not provided"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Employment Details Card */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Employment Details</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditModalOpen(true)}
            >
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Building2 className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Department</p>
                <p className="text-gray-900">{employee.department}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Users className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Team</p>
                <p className="text-gray-900">{employee.team}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Briefcase className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Job Title</p>
                <p className="text-gray-900">{employee.jobTitle}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <CalendarDays className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Joining Date
                </p>
                <p className="text-gray-900">
                  {new Date(employee.joiningDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <BadgeCheck className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Employment Status
                </p>
                <p className="text-gray-900">{employee.employmentStatus}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Compensation Card */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-semibold mb-6">Compensation</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <DollarSign className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Currency</p>
                <p className="text-gray-900">{employee.currency}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Wallet className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Base Salary</p>
                <p className="text-gray-900">{employee.baseSalary}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Gift className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Benefits</p>
                <p className="text-gray-900">{employee.benefits}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <CircleDollarSign className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Salary
                </p>
                <p className="text-gray-900">{employee.totalSalary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reporting Manager Card */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-semibold mb-6">Reporting Manager</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 rounded-lg border">
              <Hash className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-600">Manager ID</p>
                <p className="text-gray-900">{employee.reportingManagerId}</p>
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
