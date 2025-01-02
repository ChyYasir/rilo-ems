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
import {
  Employee,
  Department,
  Team,
  Currency,
  EmploymentStatus,
} from "../types/employee";
import { updateEmployee } from "../server/actions/updateEmployee";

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
  reportingManagerName: string;
  reportingManagerJobTitle: string;
  reportingManagerDepartment: Department;
  reportingManagerTeam: string;
}

export function EditEmploymentInfoModal({
  isOpen,
  onClose,
  employee,
  onUpdate,
}: EditEmploymentInfoModalProps) {
  const formatDateForInput = (date: Date) => {
    try {
      return date instanceof Date && !isNaN(date.getTime())
        ? date.toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0];
    } catch (error) {
      return new Date().toISOString().split("T")[0];
    }
  };

  const [formData, setFormData] = useState<FormData>({
    department: employee.department as Department,
    team: employee.team as Team,
    jobTitle: employee.jobTitle,
    employmentStatus: employee.employmentStatus as EmploymentStatus,
    joiningDate:
      employee.joiningDate instanceof Date
        ? employee.joiningDate
        : new Date(employee.joiningDate || Date.now()),
    currency: employee.currency as Currency,
    baseSalary: employee.baseSalary,
    benefit: employee.benefit,
    totalSalary: employee.totalSalary,
    reportingManagerId: employee.reportingManagerId,
    reportingManagerName: employee.reportingManagerName || "",
    reportingManagerJobTitle: employee.reportingManagerJobTitle || "",
    reportingManagerDepartment:
      (employee.reportingManagerDepartment as Department) || "Engineering",
    reportingManagerTeam: employee.reportingManagerTeam || "",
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log("Submitting update for employee:", employee.id, formData);
      const result = await updateEmployee(employee.id, {
        department: formData.department,
        team: formData.team,
        jobTitle: formData.jobTitle,
        employmentStatus: formData.employmentStatus,
        joiningDate: formData.joiningDate.toISOString(),
        currency: formData.currency,
        baseSalary: formData.baseSalary,
        benefits: formData.benefit,
        totalSalary: formData.totalSalary,
        reportingManagerId: formData.reportingManagerId,
      });

      if (result.success && result.data) {
        onUpdate(result.data);
        onClose();
      } else {
        console.error("Failed to update employee:", result.error);
      }
    } catch (error) {
      console.error("Failed to update employee:", error);
    }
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[500px] w-[95vw] max-h-[80vh] p-0">
        <DialogHeader className="px-4 py-2 border-b bg-white sticky top-0 z-10">
          <DialogTitle>Edit Employment Information</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Basic Information */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Email
                  </label>
                  <Input
                    value={employee.email}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Job Title
                  </label>
                  <Input
                    value={formData.jobTitle}
                    onChange={(e) =>
                      handleInputChange("jobTitle", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Employment Status
                  </label>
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
                  <label className="text-sm font-medium text-gray-600">
                    Date of Joining
                  </label>
                  <Input
                    type="date"
                    value={formatDateForInput(formData.joiningDate)}
                    onChange={(e) => {
                      const date = new Date(e.target.value);
                      if (!isNaN(date.getTime())) {
                        handleInputChange("joiningDate", date);
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Compensation */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-800">
                Compensation
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Currency
                  </label>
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
                  <label className="text-sm font-medium text-gray-600">
                    Base Salary
                  </label>
                  <Input
                    type="number"
                    value={formData.baseSalary}
                    onChange={(e) =>
                      handleInputChange("baseSalary", Number(e.target.value))
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Benefit
                  </label>
                  <Input
                    type="number"
                    value={formData.benefit}
                    onChange={(e) =>
                      handleInputChange("benefit", Number(e.target.value))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Total Salary
                  </label>
                  <Input
                    disabled
                    type="number"
                    value={formData.totalSalary}
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </div>

            {/* Reporting Manager */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-800">
                Reporting Manager
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Manager ID
                  </label>
                  <Input
                    value={formData.reportingManagerId}
                    onChange={(e) =>
                      handleInputChange("reportingManagerId", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Manager Name
                  </label>
                  <Input
                    value={formData.reportingManagerName}
                    onChange={(e) =>
                      handleInputChange("reportingManagerName", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">
                    Manager Department
                  </label>
                  <Select
                    value={formData.reportingManagerDepartment}
                    onValueChange={(value: Department) =>
                      handleInputChange("reportingManagerDepartment", value)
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
                  <label className="text-sm font-medium text-gray-600">
                    Manager Team
                  </label>
                  <Select
                    value={formData.reportingManagerTeam}
                    onValueChange={(value: string) =>
                      handleInputChange("reportingManagerTeam", value)
                    }
                    disabled={!formData.reportingManagerDepartment}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.reportingManagerDepartment &&
                        teams[formData.reportingManagerDepartment].map(
                          (team) => (
                            <SelectItem key={team} value={team}>
                              {team}
                            </SelectItem>
                          )
                        )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 p-4 border-t bg-gray-50">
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
