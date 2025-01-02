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
        const result = await getPendingPayrolls();
        if (result.success && result.data) {
          const uniqueEmployees = Array.from(new Map(result.data.map(employee => [employee.id, employee])).values());
          setEmployees(uniqueEmployees.map(employee => ({
            ...employee,
            employeeId: employee.employeeId,
            name: employee.name,
            jobTitle: employee.jobTitle,
            payDate: employee.payDate ? new Date(employee.payDate) : new Date(),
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
    if (selectedEmployees.length === employees.length) {
      setSelectedEmployees([])
    } else {
      setSelectedEmployees([...employees])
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

      const payrollIds = selectedEmployees.map(emp => emp.payrollId);
      const result = await updatePayrolls(payrollIds);
      
      if (result.success) {
        toast({
          title: "Success",
          description: "Payroll processed successfully",
        });
        // Refresh the list after update
        const updatedResult = await getPendingPayrolls();
        if (updatedResult.success && updatedResult.data) {
          const uniqueEmployees = Array.from(new Map(updatedResult.data.map(employee => [employee.id, employee])).values());
          setEmployees(uniqueEmployees.map(employee => ({
            ...employee,
            employeeId: employee.employeeId,
            name: employee.name,
            jobTitle: employee.jobTitle,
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

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-4">
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Run Payroll</h1>
          <Button onClick={handleSelectAll}>
            {selectedEmployees.length === employees.length ? "Deselect All" : "Select All"}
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
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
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
                  <div className="flex items-center justify-center gap-2">
                    {format(new Date(employee.payDate), 'MMM dd, yyyy')}
                    <Popover>
                      <PopoverTrigger>
                        <Calendar className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground" />
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <CalendarComponent
                          mode="single"
                          selected={new Date(employee.payDate)}
                          onSelect={async (date) => {
                            if (date) {
                              const result = await updatePayDate(employee.payrollId, date);
                              if (result.success) {
                                // Refresh the list
                                const updatedResult = await getPendingPayrolls();
                                if (updatedResult.success && updatedResult.data) {
                                  const uniqueEmployees = Array.from(new Map(updatedResult.data.map(employee => [employee.id, employee])).values());
                                  setEmployees(uniqueEmployees.map(employee => ({
                                    ...employee,
                                    employeeId: employee.employeeId,
                                    name: employee.name,
                                    jobTitle: employee.jobTitle,
                                    payDate: employee.payDate ? new Date(employee.payDate) : new Date(),
                                  })));
                                }
                                toast({
                                  title: "Success",
                                  description: "Pay date updated successfully"
                                });
                              } else {
                                toast({
                                  title: "Error",
                                  description: result.message,
                                  variant: "destructive"
                                });
                              }
                            }
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-muted-foreground">Selected: {selectedEmployees.length} employees</p>
          <p className="text-lg font-semibold">Total Amount: {formatCurrency(totalSelectedAmount)}</p>
        </div>
        <Button onClick={handleSubmitPayroll} disabled={selectedEmployees.length === 0}>
          Submit Payroll
        </Button>
      </div>
      
    </div>
    
  )
}

