"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import {
  Employee,
  Department,
  Team,
  Currency,
  EmploymentStatus,
} from "../types/employee";

interface EditEmploymentInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: Employee;
  onUpdate: (updatedEmployee: Employee) => void;
}

interface FormData {
  department: Department;
  team: Team;
  jobTitle: string;
  employmentStatus: EmploymentStatus;
  joiningDate: Date;
  currency: Currency;
  baseSalary: number;
  benefit: number;
  totalSalary: number;
  reportingManagerId: string;
}

export function EditEmploymentInfoModal({
  isOpen,
  onClose,
  employee,
  onUpdate,
}: EditEmploymentInfoModalProps) {
  const [formData, setFormData] = useState<FormData>({
    department: employee.department,
    team: employee.team,
    jobTitle: employee.jobTitle,
    employmentStatus: employee.employmentStatus,
    joiningDate: new Date(employee.joiningDate),
    currency: employee.currency,
    baseSalary: employee.baseSalary,
    benefit: employee.benefit,
    totalSalary: employee.totalSalary,
    reportingManagerId: employee.reportingManagerId,
  });

  const handleInputChange = (
    field: keyof FormData,
    value: FormData[keyof FormData]
  ) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      // Automatically calculate total salary when base salary or benefit changes
      if (field === "baseSalary" || field === "benefit") {
        newData.totalSalary =
          Number(newData.baseSalary) + Number(newData.benefit);
      }

      return newData;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...employee,
      ...formData,
      joiningDate: formData.joiningDate.toISOString(), // Convert Date to string
    });
    onClose();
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Edit Employment Information</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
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
                onValueChange={(value: Team) =>
                  handleInputChange("team", value)
                }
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
                value={formData.jobTitle}
                onChange={(e) => handleInputChange("jobTitle", e.target.value)}
              />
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
              <label className="text-sm font-medium">Base Salary</label>
              <Input
                type="number"
                value={formData.baseSalary}
                onChange={(e) =>
                  handleInputChange("baseSalary", Number(e.target.value))
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Benefit</label>
              <Input
                type="number"
                value={formData.benefit}
                onChange={(e) =>
                  handleInputChange("benefit", Number(e.target.value))
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Total Salary</label>
              <Input disabled type="number" value={formData.totalSalary} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Reporting Manager ID
              </label>
              <Input
                value={formData.reportingManagerId}
                onChange={(e) =>
                  handleInputChange("reportingManagerId", e.target.value)
                }
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
