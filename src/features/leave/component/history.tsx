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
import { cn } from "@/lib/utils";
import { fetchEmployeeLeaves } from "../server/actions/getLeaves";
import type { Leave } from "../types/leave";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function LeaveHistory() {
  const router = useRouter();
  const { data: session } = useSession();
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        if (!session?.user?.id) return;

        const response = await fetchEmployeeLeaves(
          session.user.id,
          currentPage,
          itemsPerPage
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
  }, [session?.user?.id, currentPage, itemsPerPage]);

  const filteredLeaves = leaves.filter((leave) => {
    const leaveDate = new Date(leave.startDate);
    const matchesYear =
      !selectedYear || leaveDate.getFullYear().toString() === selectedYear;
    const matchesMonth =
      !selectedMonth || leaveDate.getMonth().toString() === selectedMonth;

    return matchesYear && matchesMonth;
  });

  const handleViewDetails = (leaveId: string) => {
    router.push(`./my/details?id=${leaveId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading history...</div>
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
        <CardTitle>Leave History</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {/* Leave Balance */}
        <div className="mb-4">
          <div className="flex justify-between">
            <div>Total Paid Leave: 15</div>
            <div>Remaining Paid Leave: 10</div>
          </div>
          <div className="flex justify-between">
            <div>Total Sick Leave: 20</div>
            <div>Remaining Sick Leave: 15</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex space-x-4">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select Month" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }).map((_, index) => (
                  <SelectItem key={index} value={index.toString()}>
                    {new Date(0, index).toLocaleString("default", {
                      month: "long",
                    })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table with updated styling */}
        <div className="w-full">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left border-b whitespace-nowrap">
                  Leave Type
                </th>
                <th className="p-3 text-left border-b whitespace-nowrap">
                  Duration Type
                </th>
                <th className="p-3 text-left border-b whitespace-nowrap">
                  Duration
                </th>
                <th className="p-3 text-left border-b whitespace-nowrap">
                  Starting Date
                </th>
                <th className="p-3 text-left border-b whitespace-nowrap">
                  Ending Date
                </th>
                <th className="p-3 text-left border-b whitespace-nowrap">
                  Status
                </th>
                <th className="p-3 text-left border-b whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLeaves.map((leave) => (
                <tr key={leave._id} className="hover:bg-gray-100">
                  <td className="p-3 border-b">{leave.leaveType}</td>
                  <td className="p-3 border-b">{leave.durationType}</td>
                  <td className="p-3 border-b">{leave.duration} days</td>
                  <td className="p-3 border-b">
                    {new Date(leave.startDate).toLocaleDateString()}
                  </td>
                  <td className="p-3 border-b">
                    {new Date(leave.endDate).toLocaleDateString()}
                  </td>
                  <td className="p-3 border-b">{leave.status}</td>
                  <td className="p-3 border-b">
                    <Button
                      className="view-details-btn"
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
              <SelectTrigger className="items-per-page-select">
                <SelectValue placeholder="5" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-1">
            <Button
              className="pagination-btn"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            {Array.from({ length: totalPages }).map((_, index) => (
              <Button
                key={index}
                className={cn(
                  "pagination-btn",
                  currentPage === index + 1 && "active"
                )}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </Button>
            ))}
            <Button
              className="pagination-btn"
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
