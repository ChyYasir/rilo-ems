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
import "../styles/list.css";
import { useRouter } from "next/navigation";

export default function RequestList() {
  const router = useRouter();

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle>Pending Requests</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex justify-between items-center mb-4">
          <Input placeholder="Search" className="w-1/3" />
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
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left border-b">ID</th>
                <th className="p-3 text-left border-b">Name</th>
                <th className="p-3 text-left border-b">Job Title</th>
                <th className="p-3 text-left border-b">Duration Type</th>
                <th className="p-3 text-left border-b">Duration</th>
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
                  <td className="p-3 border-b">Full Day</td>
                  <td className="p-3 border-b">2 days</td>
                  <td className="p-3 border-b">
                    <button
                      className="custom-button"
                      onClick={() => router.push("./approve/request")}
                    >
                      View Details
                    </button>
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
              <SelectTrigger className="items-select">
                <SelectValue placeholder="5" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="pagination-container">
            <button className="pagination-button">Previous</button>
            {Array.from({ length: 4 }).map((_, index) => (
              <button
                key={index}
                className={`pagination-button ${index === 0 ? "active" : ""}`}
              >
                {index + 1}
              </button>
            ))}
            <button className="pagination-button">Next</button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
