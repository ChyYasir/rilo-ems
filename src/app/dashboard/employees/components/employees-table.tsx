"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Employee,
  EmployeeTableFilters,
  EmployeeTableSort,
} from "../types/employee";
import { useRouter } from "next/navigation";
import { ChevronDown, Filter, Search, Plus, Trash } from "lucide-react";

interface EmployeesTableProps {
  employees: Employee[];
  onDelete: (ids: string[]) => void;
  onAddClick: () => void;
}

export function EmployeesTable({
  employees,
  onDelete,
  onAddClick,
}: EmployeesTableProps) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<EmployeeTableSort>({
    field: "id",
    direction: "asc",
  });
  const [filters, setFilters] = useState<EmployeeTableFilters>({});

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      !searchQuery ||
      employee.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment =
      !filters.department || employee.department === filters.department;
    const matchesStatus =
      !filters.status || employee.employmentStatus === filters.status;
    const matchesJobTitle =
      !filters.jobTitle || employee.jobTitle === filters.jobTitle;

    return (
      matchesSearch && matchesDepartment && matchesStatus && matchesJobTitle
    );
  });

  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    const direction = sort.direction === "asc" ? 1 : -1;
    switch (sort.field) {
      case "id":
        return direction * a.id.localeCompare(b.id);
      case "name":
        return direction * a.name.localeCompare(b.name);
      case "joiningDate":
        return (
          direction *
          (new Date(a.joiningDate).getTime() -
            new Date(b.joiningDate).getTime())
        );
      default:
        return 0;
    }
  });

  const handleSort = (field: EmployeeTableSort["field"]) => {
    setSort((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleRowClick = (id: string) => {
    router.push(`/dashboard/employees/${id}`);
  };

  const toggleSelectAll = () => {
    setSelectedIds(
      selectedIds.length === employees.length ? [] : employees.map((e) => e.id)
    );
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID, name, job title, department..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem onClick={() => setFilters({})}>
                Clear filters
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  setFilters((prev) => ({ ...prev, department: "Engineering" }))
                }
              >
                Engineering
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  setFilters((prev) => ({ ...prev, department: "Marketing" }))
                }
              >
                Marketing
              </DropdownMenuItem>
              {/* Add more filter options */}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(selectedIds)}
            >
              <Trash className="mr-2 h-4 w-4" />
              Delete Selected
            </Button>
          )}
          <Button onClick={onAddClick}>
            <Plus className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <input
                  type="checkbox"
                  checked={selectedIds.length === employees.length}
                  onChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("id")}
              >
                ID{" "}
                {sort.field === "id" && (
                  <ChevronDown className="inline h-4 w-4" />
                )}
              </TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("name")}
              >
                Name{" "}
                {sort.field === "name" && (
                  <ChevronDown className="inline h-4 w-4" />
                )}
              </TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("joiningDate")}
              >
                Joining Date{" "}
                {sort.field === "joiningDate" && (
                  <ChevronDown className="inline h-4 w-4" />
                )}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedEmployees.map((employee) => (
              <TableRow
                key={employee.id}
                className="cursor-pointer"
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.tagName !== "INPUT") {
                    handleRowClick(employee.id);
                  }
                }}
              >
                <TableCell>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(employee.id)}
                    onChange={() => toggleSelect(employee.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </TableCell>
                <TableCell>{employee.id}</TableCell>
                <TableCell>{employee.name}</TableCell>
                <TableCell>{employee.jobTitle}</TableCell>
                <TableCell>{employee.department}</TableCell>
                <TableCell>{employee.phone}</TableCell>
                <TableCell>{employee.employmentStatus}</TableCell>
                <TableCell>
                  {new Date(employee.joiningDate).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
