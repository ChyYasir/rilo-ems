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
  email: string;
  phone: string;
  department: Department;
  team: Team;
  jobTitle: string;
  currency: Currency;
  joiningDate: Date;
  baseSalary: string | number;
  benefit: string | number;
  totalSalary: number;
  employmentStatus: EmploymentStatus;
  reportingManagerId: string;
  reportingManagerName: string;
  name: string;
  role: string;
}

export interface AddEmployeeFormProps {
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

export function AddEmployeeForm({ onSubmit, onCancel }: AddEmployeeFormProps) {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    phone: "",
    department: "" as Department,
    team: "" as Team,
    jobTitle: "",
    currency: "" as Currency,
    joiningDate: new Date(),
    baseSalary: "",
    benefit: "",
    totalSalary: 0,
    employmentStatus: "" as EmploymentStatus,
    reportingManagerId: "",
    reportingManagerName: "",
    name: "",
    role: "",
  });

  const handleInputChange = (
    field: keyof FormData,
    value: FormData[keyof FormData]
  ) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      if (field === "baseSalary" || field === "benefit") {
        const base = field === "baseSalary" ? value : prev.baseSalary;
        const benefit = field === "benefit" ? value : prev.benefit;

        const baseNum = base === "" || base === null ? 0 : Number(base);
        const benefitNum =
          benefit === "" || benefit === null ? 0 : Number(benefit);

        newData.totalSalary = baseNum + benefitNum;
      }

      return newData;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submissionData = {
      ...formData,
      baseSalary: !formData.baseSalary ? 0 : Number(formData.baseSalary),
      benefit: !formData.benefit ? 0 : Number(formData.benefit),
    };
    onSubmit(submissionData);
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
    <form onSubmit={handleSubmit} className="flex flex-col">
      <div className="space-y-3">
        {/* Personal Information */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-800 flex items-center gap-2">
            Personal Information
          </h3>
          <div className="space-y-2">
            <Input
              required
              placeholder="Employee Name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />

            <div className="grid grid-cols-2 gap-2">
              <Select
                value={formData.role}
                onValueChange={(value: string) =>
                  handleInputChange("role", value)
                }
              >
                <SelectTrigger>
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

              <Input
                required
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </div>

            <Input
              required
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
            />
          </div>
        </div>

        {/* Employment Information */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-800">
            Employment Information
          </h3>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Select
                value={formData.department}
                onValueChange={(value: Department) =>
                  handleInputChange("department", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={formData.team}
                onValueChange={(value: Team) =>
                  handleInputChange("team", value)
                }
                disabled={!formData.department}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Team" />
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

            <div className="grid grid-cols-2 gap-2">
              <Input
                required
                placeholder="Job Title"
                value={formData.jobTitle}
                onChange={(e) => handleInputChange("jobTitle", e.target.value)}
              />

              <Select
                value={formData.employmentStatus}
                onValueChange={(value: EmploymentStatus) =>
                  handleInputChange("employmentStatus", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Employment Status" />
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
          </div>
        </div>

        {/* Compensation */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-800">Compensation</h3>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Select
                value={formData.currency}
                onValueChange={(value: Currency) =>
                  handleInputChange("currency", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Currency" />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency} value={currency}>
                      {currency}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                required
                type="number"
                placeholder="Base Salary"
                value={formData.baseSalary}
                onChange={(e) =>
                  handleInputChange(
                    "baseSalary",
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                min="0"
                step="0.01"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Input
                required
                type="number"
                placeholder="Benefit Amount"
                value={formData.benefit}
                onChange={(e) =>
                  handleInputChange(
                    "benefit",
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                min="0"
                step="0.01"
              />

              <Input
                disabled
                type="number"
                placeholder="Total Salary"
                value={formData.totalSalary}
                className="bg-gray-50"
              />
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-800">
            Additional Information
          </h3>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Input
                required
                placeholder="Reporting Manager ID"
                value={formData.reportingManagerId}
                onChange={(e) =>
                  handleInputChange("reportingManagerId", e.target.value)
                }
              />

              <Input
                required
                placeholder="Reporting Manager Name"
                value={formData.reportingManagerName}
                onChange={(e) =>
                  handleInputChange("reportingManagerName", e.target.value)
                }
              />
            </div>

            <Input
              required
              type="date"
              value={formData.joiningDate.toISOString().split("T")[0]}
              onChange={(e) =>
                handleInputChange("joiningDate", new Date(e.target.value))
              }
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-4 mt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Add Employee</Button>
      </div>
    </form>
  );
}
