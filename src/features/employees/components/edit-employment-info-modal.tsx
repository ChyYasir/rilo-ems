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
  baseSalary: number | null;
  benefits: number | null;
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
    baseSalary: employee.baseSalary || null,
    benefits: employee.benefits || null,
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
    value:
      | string
      | number
      | Date
      | Department
      | Team
      | EmploymentStatus
      | Currency
      | null
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
      totalSalary:
        field === "baseSalary" || field === "benefits"
          ? (Number(field === "baseSalary" ? value : prev.baseSalary) || 0) +
            (Number(field === "benefits" ? value : prev.benefits) || 0)
          : prev.totalSalary,
    }));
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
        baseSalary: Number(formData.baseSalary) || 0,
        benefits: Number(formData.benefits) || 0,
        totalSalary:
          (Number(formData.baseSalary) || 0) + (Number(formData.benefits) || 0),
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
      <DialogContent className="max-w-[900px] w-[95vw]">
        <DialogHeader className="px-4 py-2 border-b">
          <DialogTitle>Edit Employment Information</DialogTitle>
        </DialogHeader>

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
                        Job Title
                      </label>
                      <Input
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
                        type="date"
                        value={formatDateForInput(formData.joiningDate)}
                        onChange={(e) =>
                          handleInputChange(
                            "joiningDate",
                            new Date(e.target.value)
                          )
                        }
                        className="mt-1"
                      />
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
                          formData.baseSalary === null
                            ? ""
                            : formData.baseSalary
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
                        value={
                          formData.benefits === null ? "" : formData.benefits
                        }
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

                <div>
                  <h3 className="font-medium mb-4">Reporting Manager</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600">
                        Manager ID
                      </label>
                      <Input
                        value={formData.reportingManagerId}
                        onChange={(e) =>
                          handleInputChange(
                            "reportingManagerId",
                            e.target.value
                          )
                        }
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-600">
                        Manager Name
                      </label>
                      <Input
                        value={formData.reportingManagerName}
                        onChange={(e) =>
                          handleInputChange(
                            "reportingManagerName",
                            e.target.value
                          )
                        }
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-600">
                        Manager Job Title
                      </label>
                      <Input
                        value={formData.reportingManagerJobTitle}
                        onChange={(e) =>
                          handleInputChange(
                            "reportingManagerJobTitle",
                            e.target.value
                          )
                        }
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 p-4 border-t">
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
