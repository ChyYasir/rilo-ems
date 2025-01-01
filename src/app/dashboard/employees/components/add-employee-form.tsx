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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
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
  name: string;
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
    name: "",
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
  const statuses: EmploymentStatus[] = [
    "Full Time",
    "Part Time",
    "Contract",
    "On Leave",
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <Input
            required
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Phone</label>
          <Input
            required
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Department</label>
          <Select
            value={formData.department}
            onValueChange={(value: Department) =>
              handleInputChange("department", value)
            }
          >
            <SelectTrigger>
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

        <div className="space-y-2">
          <label className="text-sm font-medium">Team</label>
          <Select
            value={formData.team}
            onValueChange={(value: Team) => handleInputChange("team", value)}
            disabled={!formData.department}
          >
            <SelectTrigger>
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

        <div className="space-y-2">
          <label className="text-sm font-medium">Job Title</label>
          <Input
            required
            value={formData.jobTitle}
            onChange={(e) => handleInputChange("jobTitle", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Currency</label>
          <Select
            value={formData.currency}
            onValueChange={(value: Currency) =>
              handleInputChange("currency", value)
            }
          >
            <SelectTrigger>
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

        <div className="space-y-2">
          <label className="text-sm font-medium">Joining Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(formData.joiningDate, "PPP")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={formData.joiningDate}
                onSelect={(date) =>
                  date && handleInputChange("joiningDate", date)
                }
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Base Salary</label>
          <Input
            required
            type="number"
            value={formData.baseSalary}
            onChange={(e) =>
              handleInputChange(
                "baseSalary",
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            min="0"
            step="0.01"
            placeholder="Enter base salary"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Benefit</label>
          <Input
            required
            type="number"
            value={formData.benefit}
            onChange={(e) =>
              handleInputChange(
                "benefit",
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            min="0"
            step="0.01"
            placeholder="Enter benefit amount"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Total Salary</label>
          <Input disabled type="number" value={formData.totalSalary} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Employment Status</label>
          <Select
            value={formData.employmentStatus}
            onValueChange={(value: EmploymentStatus) =>
              handleInputChange("employmentStatus", value)
            }
          >
            <SelectTrigger>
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

        <div className="space-y-2">
          <label className="text-sm font-medium">Reporting Manager ID</label>
          <Input
            required
            value={formData.reportingManagerId}
            onChange={(e) =>
              handleInputChange("reportingManagerId", e.target.value)
            }
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Name</label>
          <Input
            required
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Add Employee</Button>
      </div>
    </form>
  );
}
