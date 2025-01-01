"use client";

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
import "../styles/history.css";
import { useRouter } from "next/navigation";

export default function LeaveHistory() {
  const router = useRouter();

  const handleViewDetails = () => {
    router.push("./my/details");
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle>Leave History</CardTitle>
      </CardHeader>
      <CardContent>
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
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select Month" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="january">January</SelectItem>
                <SelectItem value="february">February</SelectItem>
                <SelectItem value="march">March</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left border-b">ID</th>
                <th className="p-3 text-left border-b">Name</th>
                <th className="p-3 text-left border-b">Job Title</th>
                <th className="p-3 text-left border-b">Leave Type</th>
                <th className="p-3 text-left border-b">Duration</th>
                <th className="p-3 text-left border-b">Starting Date</th>
                <th className="p-3 text-left border-b">Ending Date</th>
                <th className="p-3 text-left border-b">Status</th>
                <th className="p-3 text-left border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="p-3 border-b">
                    <input type="checkbox" />
                  </td>
                  <td className="p-3 border-b">Iqbal Hasan</td>
                  <td className="p-3 border-b">Developer</td>
                  <td className="p-3 border-b">
                    {index % 2 === 0 ? "Paid" : "—"}
                  </td>
                  <td className="p-3 border-b">2 days</td>
                  <td className="p-3 border-b">2/12/24</td>
                  <td className="p-3 border-b">3/12/24</td>
                  <td className="p-3 border-b">
                    {index % 2 === 0 ? "Approved" : "Pending"}
                  </td>
                  <td className="p-3 border-b">
                    <Button
                      className="view-details-btn"
                      onClick={handleViewDetails}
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
            <Select>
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
            <Button className="pagination-btn">Previous</Button>
            {Array.from({ length: 4 }).map((_, index) => (
              <Button
                key={index}
                className={cn("pagination-btn", index === 0 && "active")}
              >
                {index + 1}
              </Button>
            ))}
            <Button className="pagination-btn">Next</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
