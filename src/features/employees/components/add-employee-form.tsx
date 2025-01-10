"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Department,
  Team,
  Currency,
  EmploymentStatus,
} from "../types/employee";

export interface FormData {
  name: string;
  email: string;
  phone: string;
  role: string;
  department: Department;
  team: Team;
  jobTitle: string;
  employmentStatus: EmploymentStatus;
  joiningDate: string;
  currency: Currency;
  baseSalary: number | null;
  benefits: number | null;
  totalSalary: number;
  reportingManagerId: string;
  reportingManagerName: string;
}

export interface AddEmployeeFormProps {
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

export function AddEmployeeForm({ onSubmit, onCancel }: AddEmployeeFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    role: "Employee",
    department: "Engineering",
    team: "Frontend",
    jobTitle: "",
    employmentStatus: "Full-Time",
    joiningDate: new Date().toISOString().split("T")[0],
    currency: "USD",
    baseSalary: null,
    benefits: null,
    totalSalary: 0,
    reportingManagerId: "",
    reportingManagerName: "",
  });

  const handleInputChange = (
    field: keyof FormData,
    value: FormData[keyof FormData]
  ) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      if (field === "baseSalary" || field === "benefits") {
        const base = field === "baseSalary" ? value : prev.baseSalary;
        const benefits = field === "benefits" ? value : prev.benefits;

        const baseNum = base === "" || base === null ? 0 : Number(base);
        const benefitsNum =
          benefits === "" || benefits === null ? 0 : Number(benefits);

        newData.totalSalary = baseNum + benefitsNum;
      }

      return newData;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      baseSalary: Number(formData.baseSalary) || 0,
      benefits: Number(formData.benefits) || 0,
      totalSalary:
        (Number(formData.baseSalary) || 0) + (Number(formData.benefits) || 0),
    });
  };

  const departments: Department[] = [
    "Engineering",
    "Marketing",
    "Sales",
    "Finance",
    "HR",
    "Operations",
  ];

  const teams: Record<Department, Team[]> = {
    Engineering: ["Frontend", "Backend", "DevOps"],
    Marketing: ["Design", "Product"],
    Sales: ["Management"],
    Finance: ["Management"],
    HR: ["Management"],
    Operations: ["Management"],
  };

  const currencies: Currency[] = ["USD", "BDT"];
  const statuses: EmploymentStatus[] = ["Full-Time", "Part-Time"];

  return (
    <form onSubmit={handleSubmit}>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">Basic Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Name
                  </label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Email
                  </label>
                  <Input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Phone
                  </label>
                  <Input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Role
                  </label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => handleInputChange("role", value)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Employee", "HR", "Accountant"].map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-4">Department Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Department
                  </label>
                  <Select
                    value={formData.department}
                    onValueChange={(value: Department) =>
                      handleInputChange("department", value)
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Team
                  </label>
                  <Select
                    value={formData.team}
                    onValueChange={(value: Team) =>
                      handleInputChange("team", value)
                    }
                    disabled={!formData.department}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.department &&
                        teams[formData.department].map((team) => (
                          <SelectItem key={team} value={team}>
                            {team}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">Employment Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Job Title
                  </label>
                  <Input
                    required
                    value={formData.jobTitle}
                    onChange={(e) =>
                      handleInputChange("jobTitle", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Employment Status
                  </label>
                  <Select
                    value={formData.employmentStatus}
                    onValueChange={(value: EmploymentStatus) =>
                      handleInputChange("employmentStatus", value)
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Joining Date
                  </label>
                  <Input
                    required
                    type="date"
                    value={formData.joiningDate}
                    onChange={(e) =>
                      handleInputChange("joiningDate", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Reporting Manager ID
                  </label>
                  <Input
                    required
                    value={formData.reportingManagerId}
                    onChange={(e) =>
                      handleInputChange("reportingManagerId", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Reporting Manager Name
                  </label>
                  <Input
                    required
                    value={formData.reportingManagerName}
                    onChange={(e) =>
                      handleInputChange("reportingManagerName", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-4">Compensation</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Currency
                  </label>
                  <Select
                    value={formData.currency}
                    onValueChange={(value: Currency) =>
                      handleInputChange("currency", value)
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem key={currency} value={currency}>
                          {currency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Base Salary
                  </label>
                  <Input
                    required
                    type="number"
                    value={
                      formData.baseSalary === null ? "" : formData.baseSalary
                    }
                    onChange={(e) =>
                      handleInputChange(
                        "baseSalary",
                        e.target.value ? Number(e.target.value) : null
                      )
                    }
                    min="0"
                    step="0.01"
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Benefits
                  </label>
                  <Input
                    required
                    type="number"
                    value={formData.benefits === null ? "" : formData.benefits}
                    onChange={(e) =>
                      handleInputChange(
                        "benefits",
                        e.target.value ? Number(e.target.value) : null
                      )
                    }
                    min="0"
                    step="0.01"
                    className="mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Total Salary
                  </label>
                  <Input
                    type="number"
                    value={
                      (Number(formData.baseSalary) || 0) +
                      (Number(formData.benefits) || 0)
                    }
                    disabled
                    className="mt-1 bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 p-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Add Employee</Button>
      </div>
    </form>
  );
}
