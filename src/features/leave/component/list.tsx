"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { fetchPendingLeaves } from "../server/actions/getLeaves";
import type { Leave } from "../types/leave";
import "../styles/list.css";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function RequestList() {
  const router = useRouter();
  const { data: session } = useSession();
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (!session?.user?.id || !session?.user?.role) return;

        const response = await fetchPendingLeaves(
          currentPage,
          itemsPerPage,
          session.user.role,
          session.user.id
        );

        if (response.success) {
          setLeaves(response.data);
          setTotalPages(response.pagination?.pages || 1);
        } else {
          setError(response.error || "Failed to fetch leaves");
        }
      } catch (error) {
        setError("Failed to fetch leaves");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [session?.user?.id, session?.user?.role, currentPage, itemsPerPage]);

  const filteredLeaves = leaves.filter((leave) => {
    const matchesSearch =
      leave.employeeId.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leave.employeeId.jobTitle
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const leaveDate = new Date(leave.startDate);
    const matchesYear =
      !selectedYear || leaveDate.getFullYear().toString() === selectedYear;
    const matchesMonth =
      !selectedMonth || leaveDate.getMonth().toString() === selectedMonth;

    return matchesSearch && matchesYear && matchesMonth;
  });

  const handleViewDetails = (leaveId: string) => {
    router.push(`./approve/request?id=${leaveId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading requests...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg text-red-500">
          Error loading leaves: {error}
        </div>
      </div>
    );
  }

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle>Pending Requests</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex justify-between items-center mb-4">
          <Input
            placeholder="Search by name or job title"
            className="w-1/3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="flex space-x-4">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 7 }, (_, i) => 2024 + i).map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select Month" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }).map((_, index) => (
                  <SelectItem key={index} value={index.toString()}>
                    {new Date(2024, index).toLocaleString("default", {
                      month: "long",
                    })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left border-b">Name</th>
                <th className="p-3 text-left border-b">Job Title</th>
                <th className="p-3 text-left border-b">Duration Type</th>
                <th className="p-3 text-left border-b">Duration</th>
                <th className="p-3 text-left border-b">Start Date</th>
                <th className="p-3 text-left border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeaves.map((leave) => (
                <tr key={leave._id} className="hover:bg-gray-100">
                  <td className="p-3 border-b">{leave.employeeId.name}</td>
                  <td className="p-3 border-b">{leave.employeeId.jobTitle}</td>
                  <td className="p-3 border-b">{leave.durationType}</td>
                  <td className="p-3 border-b">{leave.duration} days</td>
                  <td className="p-3 border-b">
                    {new Date(leave.startDate).toLocaleDateString()}
                  </td>
                  <td className="p-3 border-b">
                    <Button
                      className="custom-button"
                      onClick={() => handleViewDetails(leave._id)}
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-2">
            <label>Items per page:</label>
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => setItemsPerPage(Number(value))}
            >
              <SelectTrigger className="items-select">
                <SelectValue placeholder="5" />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 25].map((value) => (
                  <SelectItem key={value} value={value.toString()}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="pagination-container">
            <Button
              className="pagination-button"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            {Array.from({ length: totalPages }).map((_, index) => (
              <Button
                key={index}
                className={cn(
                  "pagination-button",
                  currentPage === index + 1 && "active"
                )}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </Button>
            ))}
            <Button
              className="pagination-button"
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
