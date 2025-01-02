"use client";

import { useState, useEffect, useCallback } from "react";
import { EmployeesTable } from "@/features/employees/components/employees-table";
import { AddEmployeeModal } from "@/features/employees/components/add-employee-modal";
import { Employee } from "@/features/employees/types/employee";
import {
  getEmployees,
  deleteEmployees,
} from "@/features/employees/server/actions/employeeActions";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const itemsPerPage = 10;

  const fetchEmployees = useCallback(async () => {
    try {
      setIsLoading(true);
      const result = await getEmployees({
        search: searchQuery,
        department: selectedDepartment,
        employmentStatus: selectedStatus,
        page: currentPage,
        limit: itemsPerPage,
      });

      if (result.success && result.data) {
        setEmployees(result.data);
        if (result.pagination) {
          setTotalPages(result.pagination.totalPages);
          setTotalEmployees(result.pagination.total);
        }
      } else {
        console.error("Failed to fetch employees:", result.error);
        setEmployees([]);
      }
    } catch (error) {
      console.error("Failed to fetch employees:", error);
      setEmployees([]);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, selectedDepartment, selectedStatus, currentPage]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDelete = async (ids: string[]) => {
    try {
      const result = await deleteEmployees(ids);
      if (result.success) {
        fetchEmployees();
      }
    } catch (error) {
      console.error("Failed to delete employees:", error);
    }
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Always show first page
    pageNumbers.push(1);

    // Calculate start and end of the current group
    let start = Math.max(2, currentPage - 1);
    let end = Math.min(totalPages - 1, currentPage + 1);

    // Adjust if at the start or end
    if (currentPage <= 2) {
      end = 4;
    }
    if (currentPage >= totalPages - 1) {
      start = totalPages - 3;
    }

    // Add ellipsis and numbers
    if (start > 2) {
      pageNumbers.push("...");
    }
    for (let i = start; i <= end; i++) {
      pageNumbers.push(i);
    }
    if (end < totalPages - 1) {
      pageNumbers.push("...");
    }

    // Always show last page
    pageNumbers.push(totalPages);

    return pageNumbers;
  };

  return (
    <div className="container mx-auto py-6">
      <h1 className="mb-6 text-2xl font-bold">Employees</h1>
      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Search employees..."
          className="rounded-md border px-4 py-2"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
        />
        <select
          className="rounded-md border px-4 py-2"
          value={selectedDepartment}
          onChange={(e) => {
            setSelectedDepartment(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>
        <select
          className="rounded-md border px-4 py-2"
          value={selectedStatus}
          onChange={(e) => {
            setSelectedStatus(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Statuses</option>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
        </select>
      </div>

      <EmployeesTable
        employees={employees}
        onDelete={handleDelete}
        onAddClick={() => setIsAddModalOpen(true)}
        isLoading={isLoading}
      />

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {employees.length} of {totalEmployees} employees
        </div>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) handlePageChange(currentPage - 1);
                }}
                className={
                  currentPage === 1 ? "pointer-events-none opacity-50" : ""
                }
              />
            </PaginationItem>

            {getPageNumbers().map((pageNumber, index) => (
              <PaginationItem key={index}>
                {pageNumber === "..." ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageChange(pageNumber as number);
                    }}
                    isActive={currentPage === pageNumber}
                  >
                    {pageNumber}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages)
                    handlePageChange(currentPage + 1);
                }}
                className={
                  currentPage === totalPages
                    ? "pointer-events-none opacity-50"
                    : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>

      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={() => {
          fetchEmployees();
          setIsAddModalOpen(false);
        }}
      />
    </div>
  );
}
