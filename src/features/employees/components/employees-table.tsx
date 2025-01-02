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
  Department,
  EmploymentStatus,
} from "../types/employee";
import { useRouter } from "next/navigation";
import { ChevronDown, Filter, Search, Plus, Trash } from "lucide-react";

interface EmployeesTableProps {
  employees: Employee[];
  onDelete: (ids: string[]) => void;
  onAddClick: () => void;
  isLoading?: boolean;
}

export function EmployeesTable({
  employees,
  onDelete,
  onAddClick,
  isLoading = false,
}: EmployeesTableProps) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<EmployeeTableSort>({
    field: "id",
    direction: "asc",
  });
  const [filters, setFilters] = useState<EmployeeTableFilters>({});

  const departments: Department[] = [
    "Engineering",
    "Marketing",
    "Sales",
    "Finance",
    "HR",
    "Operations",
  ];

  const statuses: EmploymentStatus[] = ["Full-Time", "Part-Time"];

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      !searchQuery ||
      employee.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment =
      !filters.department || employee.department === filters.department;
    const matchesStatus =
      !filters.status || employee.employmentStatus === filters.status;
    const matchesJobTitle =
      !filters.jobTitle ||
      employee.jobTitle.toLowerCase().includes(filters.jobTitle.toLowerCase());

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

  const handleDelete = async (ids: string[]) => {
    await onDelete(ids);
    setSelectedIds([]); // Clear selected IDs after deletion
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID, name"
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
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem onClick={() => setFilters({})}>
                Clear all filters
              </DropdownMenuItem>
              <div className="px-2 py-2">
                <div className="mb-2 text-sm font-medium">Department</div>
                {departments.map((dept) => (
                  <DropdownMenuItem
                    key={dept}
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, department: dept }))
                    }
                  >
                    {dept}
                  </DropdownMenuItem>
                ))}
              </div>
              <div className="px-2 py-2">
                <div className="mb-2 text-sm font-medium">Status</div>
                {statuses.map((status) => (
                  <DropdownMenuItem
                    key={status}
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, status: status }))
                    }
                  >
                    {status}
                  </DropdownMenuItem>
                ))}
              </div>
              <div className="px-2 py-2">
                <div className="mb-2 text-sm font-medium">Job Title</div>
                <Input
                  placeholder="Filter by job title"
                  value={filters.jobTitle || ""}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      jobTitle: e.target.value,
                    }))
                  }
                  className="h-8"
                />
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleDelete(selectedIds)}
            >
              <Trash className="mr-2 h-4 w-4" />
              Delete Selected ({selectedIds.length})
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
                  disabled={isLoading}
                />
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => handleSort("id")}
              >
                <div className="flex items-center">
                  ID
                  {sort.field === "id" && (
                    <ChevronDown
                      className={`ml-1 h-4 w-4 ${
                        sort.direction === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => handleSort("name")}
              >
                <div className="flex items-center">
                  Name
                  {sort.field === "name" && (
                    <ChevronDown
                      className={`ml-1 h-4 w-4 ${
                        sort.direction === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => handleSort("joiningDate")}
              >
                <div className="flex items-center">
                  Joining Date
                  {sort.field === "joiningDate" && (
                    <ChevronDown
                      className={`ml-1 h-4 w-4 ${
                        sort.direction === "desc" ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  Loading...
                </TableCell>
              </TableRow>
            ) : sortedEmployees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  No employees found
                </TableCell>
              </TableRow>
            ) : (
              sortedEmployees.map((employee) => (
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
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
