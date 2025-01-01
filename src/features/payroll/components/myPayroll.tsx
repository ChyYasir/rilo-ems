"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react"

export default function Mypayroll() {
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [sortField, setSortField] = useState<"baseSalary" | "totalSalary" | "">("")
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [selectedMonth, setSelectedMonth] = useState("")
  const itemsPerPage = 5

  const salaryReports = [
    {
      id: "SAL001",
      paymentDate: "2024-01-15",
      month: "January",
      baseSalary: 5000,
      benefit: 500,
      totalSalary: 5500,
    },
    {
      id: "SAL002",
      paymentDate: "2024-02-15",
      month: "February",
      baseSalary: 5000,
      benefit: 600,
      totalSalary: 5600,
    },
    {
      id: "SAL003",
      paymentDate: "2024-03-15",
      month: "March",
      baseSalary: 5200,
      benefit: 500,
      totalSalary: 5700,
    },
    {
      id: "SAL004",
      paymentDate: "2024-04-15",
      month: "April",
      baseSalary: 5200,
      benefit: 700,
      totalSalary: 5900,
    },
    {
      id: "SAL005",
      paymentDate: "2024-05-15",
      month: "May",
      baseSalary: 5200,
      benefit: 500,
      totalSalary: 5700,
    },
    {
      id: "SAL006",
      paymentDate: "2024-06-15",
      month: "June",
      baseSalary: 5500,
      benefit: 600,
      totalSalary: 6100,
    },
  ]

  const years = ["2024", "2023", "2022", "2021"]
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  // Apply filters
  const filteredReports = salaryReports
    .filter((report) => {
      const matchesSearch =
        report.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.baseSalary.toString().includes(searchQuery) ||
        report.totalSalary.toString().includes(searchQuery)
      const matchesYear = selectedYear
        ? new Date(report.paymentDate).getFullYear().toString() === selectedYear
        : true
      const matchesMonth = selectedMonth ? report.month === selectedMonth : true
      return matchesSearch && matchesYear && matchesMonth
    })
    .sort((a, b) => {
      if (sortField === "baseSalary" || sortField === "totalSalary") {
        const fieldA = a[sortField]
        const fieldB = b[sortField]
        return sortDirection === "asc" ? fieldA - fieldB : fieldB - fieldA
      }
      return 0
    })

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentReports = filteredReports.slice(startIndex, endIndex)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-4">
      {/* Heading */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Payroll</h1>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search by ID, Base Salary, or Total Salary..."
          className="w-full sm:w-[300px]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="flex gap-2">
          <Select
            value={selectedYear}
            onValueChange={(value) => {
              setSelectedYear(value)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {years.map((year) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={selectedMonth}
            onValueChange={(value) => {
              setSelectedMonth(value)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Months</SelectItem>
              {months.map((month) => (
                <SelectItem key={month} value={month}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Payment Date</TableHead>
              <TableHead>Month</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSortField("baseSalary")
                    setSortDirection(sortDirection === "asc" ? "desc" : "asc")
                  }}
                  className="hover:bg-transparent"
                >
                  Base Salary
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Benefit</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSortField("totalSalary")
                    setSortDirection(sortDirection === "asc" ? "desc" : "asc")
                  }}
                  className="hover:bg-transparent"
                >
                  Total Salary
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentReports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.id}</TableCell>
                <TableCell>
                  {new Date(report.paymentDate).toLocaleDateString()}
                </TableCell>
                <TableCell>{report.month}</TableCell>
                <TableCell>{formatCurrency(report.baseSalary)}</TableCell>
                <TableCell>{formatCurrency(report.benefit)}</TableCell>
                <TableCell>{formatCurrency(report.totalSalary)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}

