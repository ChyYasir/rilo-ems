"use client"

import { useState } from "react"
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

interface Employee {
  id: string
  name: string
  jobTitle: string
  baseSalary: number
  benefit: number
  totalSalary: number
}

export default function RunPayroll() {
  const router = useRouter()
  const { toast } = useToast();
  const [selectedEmployees, setSelectedEmployees] = useState<Employee[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedYear, setSelectedYear] = useState<string>("all")
  const [selectedMonth, setSelectedMonth] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  
  const years = ["2023", "2024", "2025"]
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  
  const employees: Employee[] = [
    {
      id: "EMP001",
      name: "John Doe",
      jobTitle: "Senior Developer",
      baseSalary: 6000,
      benefit: 800,
      totalSalary: 6800
    },
    {
      id: "EMP002",
      name: "Jane Smith",
      jobTitle: "Product Manager",
      baseSalary: 7000,
      benefit: 1000,
      totalSalary: 8000
    },
    {
      id: "EMP003",
      name: "Mike Johnson",
      jobTitle: "UI Designer",
      baseSalary: 5500,
      benefit: 700,
      totalSalary: 6200
    },
    {
      id: "EMP004",
      name: "Sarah Williams",
      jobTitle: "DevOps Engineer",
      baseSalary: 6500,
      benefit: 900,
      totalSalary: 7400
    },
    {
      id: "EMP005",
      name: "Alex Brown",
      jobTitle: "QA Engineer",
      baseSalary: 5000,
      benefit: 600,
      totalSalary: 5600
    },
    {
      id: "EMP006",
      name: "Emily Davis",
      jobTitle: "Backend Developer",
      baseSalary: 5800,
      benefit: 750,
      totalSalary: 6550
    }
  ]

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

  const handleSubmitPayroll = () => {
    console.log("Submitting payroll for:", selectedEmployees)
    toast({
      title: "Success",
      description: "Payment Updated Successfully",
    });
    router.push('/dashboard/payroll/employeepayroll')
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Run Payroll</h1>
        <Button onClick={handleSelectAll}>
          {selectedEmployees.length === employees.length ? "Deselect All" : "Select All"}
        </Button>
      </div>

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
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedEmployees.some(e => e.id === employee.id)}
                    onCheckedChange={() => handleSelectEmployee(employee)}
                  />
                </TableCell>
                <TableCell>{employee.id}</TableCell>
                <TableCell>{employee.name}</TableCell>
                <TableCell>{employee.jobTitle}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.baseSalary)}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.benefit)}</TableCell>
                <TableCell className="text-right">{formatCurrency(employee.totalSalary)}</TableCell>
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

