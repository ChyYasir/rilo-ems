"use client"

import { useState, useEffect } from "react"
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
import { ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react'
import { useSession } from "next-auth/react"
import { getPaymentHistory } from "../server/actions/payroll"
import { Badge } from "@/components/ui/badge"
import { format } from 'date-fns'
import { useToast } from "@/hooks/use-toast"

interface PayrollData {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  jobTitle: string;
  salary: number;
  benefits: number;
  status: string;
  payDate: string;
}

export default function Mypayroll() {
  const { data: session } = useSession();
  console.log("session_id", session?.user?.id);
  const [payrollData, setPayrollData] = useState<PayrollData[]>([]);

  useEffect(() => {
    const fetchPayrollData = async () => {
      try {
        const response = await getPaymentHistory();
        if (response.success && response.data) {
          setPayrollData(response.data as PayrollData[]);
        } else {
          console.error("Failed to fetch payroll data");
        }
      } catch (error) {
        console.error("Error fetching payroll data:", error);
      }
    };
    fetchPayrollData();
  }, []);
  

  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [sortField, setSortField] = useState<"baseSalary" | "totalSalary" | "">("")
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [selectedMonth, setSelectedMonth] = useState("")
  const itemsPerPage = 5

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
  const filteredReports = payrollData
    .filter((report) => {
      const matchesSearch = searchQuery === "" || 
        report.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.jobTitle.toLowerCase().includes(searchQuery.toLowerCase());

      const reportDate = new Date(report.payDate);
      const matchesYear = selectedYear === "" || selectedYear === "all-years" || 
        reportDate.getFullYear().toString() === selectedYear;
      
      const matchesMonth = selectedMonth === "" || selectedMonth === "all-months" || 
        months[reportDate.getMonth()] === selectedMonth;

      return matchesSearch && matchesYear && matchesMonth;
    });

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

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedYear, selectedMonth]);

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">My Payroll History</h1>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search by ID or Date"
          className="w-full sm:w-[300px]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="flex gap-2">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-years">All Years</SelectItem>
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
              <SelectItem value="all-months">All Months</SelectItem>
              {months.map((month) => (
                <SelectItem key={month} value={month}>{month}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Employee ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead className="text-right">Salary</TableHead>
              <TableHead className="text-right">Benefits</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center">Pay Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports
              .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
              .map((payroll) => (
                <TableRow key={payroll.id || payroll.employeeId}>
                  <TableCell className="font-medium">{payroll.employeeId}</TableCell>
                  <TableCell>{payroll.name}</TableCell>
                  <TableCell>{payroll.email}</TableCell>
                  <TableCell>{payroll.jobTitle}</TableCell>
                  <TableCell className="text-right">{formatCurrency(payroll.salary)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(payroll.benefits)}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={payroll.status === 'paid' ? 
                      "bg-green-100 text-green-800 hover:bg-green-100" : 
                      "bg-red-100 text-red-800 hover:bg-red-100"
                    }>
                      {payroll.status.charAt(0).toUpperCase() + payroll.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {format(new Date(payroll.payDate), 'MMM dd, yyyy')}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Page {currentPage} of {Math.ceil(filteredReports.length / itemsPerPage)}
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
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, Math.ceil(filteredReports.length / itemsPerPage)))}
            disabled={currentPage === Math.ceil(filteredReports.length / itemsPerPage)}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}

