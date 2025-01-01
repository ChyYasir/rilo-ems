"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { PlayCircle, ChevronLeft, ChevronRight } from 'lucide-react'

export default function EmployeePayroll() {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedYear, setSelectedYear] = useState<string>("all")
  const [selectedMonth, setSelectedMonth] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()
  const itemsPerPage = 5

  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' })

  const employees = [
    // Sample data remains unchanged
    { id: "EMP001", name: "John Doe", jobTitle: "Senior Developer", baseSalary: 6000, benefit: 800, totalSalary: 6800, status: "unpaid", month: "January", year: "2024" },
    { id: "EMP002", name: "Jane Smith", jobTitle: "Product Manager", baseSalary: 7000, benefit: 1000, totalSalary: 8000, status: "unpaid", month: "January", year: "2024" },
    { id: "EMP003", name: "Mike Johnson", jobTitle: "UI Designer", baseSalary: 5500, benefit: 700, totalSalary: 6200, status: "paid", month: "February", year: "2024" },
    { id: "EMP004", name: "Sarah Williams", jobTitle: "DevOps Engineer", baseSalary: 6500, benefit: 900, totalSalary: 7400, status: "unpaid", month: "February", year: "2024" },
    { id: "EMP005", name: "Alex Brown", jobTitle: "QA Engineer", baseSalary: 5000, benefit: 600, totalSalary: 5600, status: "paid", month: "March", year: "2024" },
    { id: "EMP006", name: "Emily Davis", jobTitle: "Backend Developer", baseSalary: 5800, benefit: 750, totalSalary: 6550, status: "paid", month: "March", year: "2024" }
  ]


  const years = ["2024", "2023", "2022"]
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  const statuses = ["paid", "unpaid"]

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = 
      employee.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesYear = selectedYear === "all" || employee.year === selectedYear
    const matchesMonth = selectedMonth === "all" || employee.month === selectedMonth
    const matchesStatus = selectedStatus === "all" || employee.status === selectedStatus
    return matchesSearch && matchesYear && matchesMonth && matchesStatus
  })

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage)
  const currentEmployees = filteredEmployees.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)


  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      unpaid: "bg-red-100 text-red-800 hover:bg-red-100",
      paid: "bg-green-100 text-green-800 hover:bg-green-100"
    }

    return (
      <Badge className={`${statusStyles[status as keyof typeof statusStyles]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const totalUnpaidPayroll = filteredEmployees
    .filter(emp => emp.status === "unpaid")
    .reduce((sum, emp) => sum + emp.totalSalary, 0)

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Employee Payroll</h1>
          <p className="text-sm text-muted-foreground">{currentMonth}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Unpaid Payroll</p>
            <p className="text-xl font-bold">{formatCurrency(totalUnpaidPayroll)}</p>
          </div>
          <Button 
            className="flex items-center gap-2" 
            onClick={() => router.push('/dashboard/payroll/employeepayroll/runpayroll')}
          >
            <PlayCircle className="h-4 w-4" />
            Run Payroll
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search by ID, Name, Job Title"
          className="w-full sm:w-[300px]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex gap-2">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {years.map((year) => (
                <SelectItem key={year} value={year}>{year}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Select Month" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Months</SelectItem>
              {months.map((month) => (
                <SelectItem key={month} value={month}>{month}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead className="text-right">Base Salary</TableHead>
              <TableHead className="text-right">Benefit</TableHead>
              <TableHead className="text-right">Total Salary</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentEmployees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell className="font-medium">{employee.id}</TableCell>
                <TableCell>{employee.name}</TableCell>
                <TableCell>{employee.jobTitle}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.baseSalary)}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.benefit)}</TableCell>
                <TableCell className="text-right font-medium">{formatCurrency(employee.totalSalary)}</TableCell>
                <TableCell className="text-center">{getStatusBadge(employee.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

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
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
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

