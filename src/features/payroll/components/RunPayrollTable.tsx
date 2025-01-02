"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast";
import { getPendingPayrolls, updatePayrolls, updatePayDate } from "../server/actions/payroll"
import { Calendar } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import DatePicker from "@/components/ui/date-packer";
import { newDate } from "react-datepicker/dist/date_utils"

interface Employee {
  id: string
  employeeId: string
  name: string
  jobTitle: string
  baseSalary: number
  benefit: number
  totalSalary: number
  payrollId: string
  status: string
  payDate: Date
  unpaidMonth: string
}

export default function RunPayroll() {
  const router = useRouter()
  const { toast } = useToast();
  const [selectedEmployees, setSelectedEmployees] = useState<Employee[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedYear, setSelectedYear] = useState<string>("all")
  const [selectedMonth, setSelectedMonth] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  
  const years = ["2023", "2024", "2025"]
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  
  useEffect(() => {
    async function fetchPendingPayrolls() {
      try {
        console.log("fetching pending payrolls");
        const result = await getPendingPayrolls();
        console.log("result", result);
        if (result.success && result.data) {
          setEmployees(result.data.map(employee => ({
            ...employee,
            employeeId: employee.employeeId,
            name: employee.name,
            jobTitle: employee.jobTitle,
            baseSalary: employee.baseSalary,
            benefit: employee.benefit,
            totalSalary: employee.totalSalary,
            payrollId: employee.payrollId,
            status: employee.status,
            payDate: employee.payDate ? new Date(employee.payDate) : new Date(),
            unpaidMonth: employee.unpaidMonth
          })));
        } else {
          setEmployees([]);
          toast({
            title: "Error",
            description: result.message,
            variant: "destructive"
          });
        }
      } catch (error) {
        setEmployees([]);
        console.error("Error fetching pending payrolls:", error);
        toast({
          title: "Error",
          description: "Failed to fetch pending payrolls",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    }

    fetchPendingPayrolls();
  }, [toast]);

  const handleSelectAll = () => {
    if (selectedEmployees.length === filteredEmployees.length) {
      setSelectedEmployees([])
    } else {
      setSelectedEmployees([...filteredEmployees])
    }
  }

  const handleSelectEmployee = (employee: Employee) => {
    if (selectedEmployees.find(e => e.id === employee.id)) {
      setSelectedEmployees(selectedEmployees.filter(e => e.id !== employee.id))
    } else {
      setSelectedEmployees([...selectedEmployees, employee])
    }
  }

  const totalSelectedAmount = selectedEmployees.reduce((sum, emp) => sum + emp.totalSalary, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const handleSubmitPayroll = async () => {
    try {
      if (selectedEmployees.length === 0) {
        toast({
          title: "Error",
          description: "Please select at least one employee",
          variant: "destructive"
        });
        return;
      }

      const payrollUpdates = selectedEmployees.map(emp => ({
        payrollId: emp.payrollId,
        payDate: emp.payDate,
      }));

      const result = await updatePayrolls(payrollUpdates);

      if (result.success) {
        toast({
          title: "Success",
          description: "Payroll processed successfully",
        });
        // Refresh the list after update
        const updatedResult = await getPendingPayrolls();
        if (updatedResult.success && updatedResult.data) {
          setEmployees(updatedResult.data.map(employee => ({
            ...employee,
            employeeId: employee.employeeId,
            name: employee.name,
            jobTitle: employee.jobTitle,
            baseSalary: employee.baseSalary,
            benefit: employee.benefit,
            totalSalary: employee.totalSalary,
            payrollId: employee.payrollId,
            status: employee.status,
            payDate: employee.payDate ? new Date(employee.payDate) : new Date(),
          })));
          setSelectedEmployees([]);
        }
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to process payroll",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error("Error processing payroll:", error);
      toast({
        title: "Error",
        description: "Failed to process payroll",
        variant: "destructive"
      });
    }
  };

  const handleDateChange = (employeeId: string, newDate: Date | null) => {
    if (!newDate) return;

    setEmployees(prevEmployees =>
      prevEmployees.map(employee =>
        employee.id === employeeId
          ? { ...employee, payDate: newDate }
          : employee
      )
    );
  };

  const filteredEmployees = employees.filter(employee => {
    // Search filter
    const searchLower = searchQuery.toLowerCase()
    const matchesSearch = searchQuery === '' ||
      employee.employeeId.toLowerCase().includes(searchLower) ||
      employee.name.toLowerCase().includes(searchLower) ||
      employee.jobTitle.toLowerCase().includes(searchLower)

    // Year and month filter
    const payDate = new Date(employee.payDate)
    const employeeYear = payDate.getFullYear().toString()
    const employeeMonth = months[payDate.getMonth()]
    
    const matchesYear = selectedYear === 'all' || employeeYear === selectedYear
    const matchesMonth = selectedMonth === 'all' || employeeMonth === selectedMonth

    return matchesSearch && matchesYear && matchesMonth
  })

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-4">
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Run Payroll</h1>
          <Button onClick={handleSelectAll}>
            {selectedEmployees.length === filteredEmployees.length ? "Deselect All" : "Select All"}
          </Button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search by ID, Name, or Job Title..."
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
                <SelectItem key={year} value={year}>{year}</SelectItem>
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
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead className="text-right">Base Salary</TableHead>
              <TableHead className="text-right">Benefit</TableHead>
              <TableHead className="text-right">Total Salary</TableHead>
              <TableHead className="text-center">Pay Date</TableHead>
              <TableHead className="text-center">Unpaid Month</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.map((employee) => (
              <TableRow key={employee.payrollId}>
                <TableCell>
                  <Checkbox
                    checked={selectedEmployees.some(e => e.id === employee.id)}
                    onCheckedChange={() => handleSelectEmployee(employee)}
                  />
                </TableCell>
                <TableCell>{employee.employeeId}</TableCell>
                <TableCell>{employee.name}</TableCell>
                <TableCell>{employee.jobTitle}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.baseSalary)}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.benefit)}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.totalSalary)}</TableCell>
                <TableCell className="text-center">
                  <DatePicker
                    selected={employee.payDate ? new Date(employee.payDate) : null}
                    onChange={(date: Date | null) => handleDateChange(employee.id, date)}
                  />
                </TableCell>
                <TableCell className="text-center">{employee.unpaidMonth}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-muted-foreground">
            Selected: {selectedEmployees.length} of {filteredEmployees.length} filtered employees ({employees.length} total)
          </p>
          <p className="text-lg font-semibold">Total Amount: {formatCurrency(totalSelectedAmount)}</p>
        </div>
        <Button onClick={handleSubmitPayroll} disabled={selectedEmployees.length === 0}>
          Submit Payroll
        </Button>
      </div>
      
    </div>
    
  )
}

