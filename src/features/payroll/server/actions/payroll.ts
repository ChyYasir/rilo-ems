// app/api/payroll/route.ts
"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/features/auth/config/auth.config";
import { ApiError } from "@/lib/exceptions/api-error";
import { ApiResponse } from "@/lib/api/api-response";
import connectDB from "@/lib/db";
import Payroll from "@/features/payroll/server/models/modelPayroll";
import { CreatePayrollData, PayrollResponse, UpdatePayrollData } from "@/features/payroll/server/models/modelPayroll";
import User from "@/models/modelUser";
import bcrypt from "bcryptjs";
import { Types } from 'mongoose';


// Add proper type for query
interface PayrollQuery {
  employeeId?: string;
  year?: number;
}

interface EmployeeDocument {
  _id: any;
  name: string;
  salary: number;
  benefits: number;
  active: boolean;
}

interface PayrollDocument {
  _id: any;
  employeeId: any;
  month: number;
  year: number;
  amount: number;
  status: string;
  payDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface DbEmployee {
  _id: any;
  employeeId: string;
  name: string;
  email: string;
  jobTitle: string;
  salary: number;
  benefits: number;
}

// Create new payroll record
export async function createPayroll(
  data: CreatePayrollData
): Promise<ApiResponse<PayrollResponse>> {
  try {
    await connectDB();

    const session = await getServerSession(authConfig);
    if (!session || !['hr', 'admin'].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    const payroll = await Payroll.create(data);

    return ApiResponse.success(
      {
        id: payroll._id.toString(),
        employeeId: payroll.employeeId.toString(),
        month: payroll.month,
        year: payroll.year,
        amount: payroll.amount,
        status: payroll.status,
        payDate: payroll.payDate.toISOString(),
        createdAt: payroll.createdAt.toISOString(),
        updatedAt: payroll.updatedAt.toISOString(),
      },
      "Payroll created successfully"
    );
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    if (error?.code === 11000) {
      throw new ApiError(400, "Payroll record already exists for this month and year");
    }
    throw new ApiError(500, "Failed to create payroll");
  }
}

// Get all payrolls with optional filtering
export async function getPayrolls(
  employeeId?: string,
  year?: number
): Promise<ApiResponse<PayrollResponse[]>> {
  try {
    await connectDB();

    const session = await getServerSession(authConfig);
    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    const query: PayrollQuery = {};
    
    if (session.user.role === 'employee') {
      query.employeeId = session.user.id;
    } else if (employeeId) {
      query.employeeId = employeeId;
    }
    
    if (year) {
      query.year = year;
    }

    const payrolls = await Payroll.find(query).sort({ year: -1, month: -1 });

    return ApiResponse.success(
      payrolls.map(payroll => ({
        id: payroll._id.toString(),
        employeeId: payroll.employeeId.toString(),
        month: payroll.month,
        year: payroll.year,
        amount: payroll.amount,
        status: payroll.status,
        payDate: payroll.payDate.toISOString(),
        createdAt: payroll.createdAt.toISOString(),
        updatedAt: payroll.updatedAt.toISOString(),
      })),
      "Payrolls retrieved successfully"
    );
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to retrieve payrolls");
  }
}

// Update payroll status
export async function updatePayrollStatus(
  payrollId: string,
  data: UpdatePayrollData
): Promise<ApiResponse<PayrollResponse>> {
  try {
    await connectDB();

    const session = await getServerSession(authConfig);
    if (!session || !['hr', 'admin'].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    const payroll = await Payroll.findByIdAndUpdate(
      payrollId,
      { status: data.status },
      { new: true }
    );

    if (!payroll) {
      throw new ApiError(404, "Payroll not found");
    }

    return ApiResponse.success(
      {
        id: payroll._id.toString(),
        employeeId: payroll.employeeId.toString(),
        month: payroll.month,
        year: payroll.year,
        amount: payroll.amount,
        status: payroll.status,
        payDate: payroll.payDate.toISOString(),
        createdAt: payroll.createdAt.toISOString(),
        updatedAt: payroll.updatedAt.toISOString(),
      },
      "Payroll status updated successfully"
    );
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update payroll status");
  }
}

// Get specific payroll by ID
export async function getPayrollById(
  payrollId: string
): Promise<ApiResponse<PayrollResponse>> {
  try {
    await connectDB();

    const session = await getServerSession(authConfig);
    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    const payroll = await Payroll.findById(payrollId);
    
    if (!payroll) {
      throw new ApiError(404, "Payroll not found");
    }

    if (session.user.role === 'employee' && 
        payroll.employeeId.toString() !== session.user.id) {
      throw new ApiError(403, "Forbidden");
    }

    return ApiResponse.success(
      {
        id: payroll._id.toString(),
        employeeId: payroll.employeeId.toString(),
        month: payroll.month,
        year: payroll.year,
        amount: payroll.amount,
        status: payroll.status,
        payDate: payroll.payDate.toISOString(),
        createdAt: payroll.createdAt.toISOString(),
        updatedAt: payroll.updatedAt.toISOString(),
      },
      "Payroll retrieved successfully"
    );
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to retrieve payroll");
  }
}

// Add this function to create sample employees
async function createSampleEmployees() {
  try {
    await connectDB();
    
    const hashedPassword = await bcrypt.hash("password123", 10);
    
    const sampleEmployees = [
      {
        name: "John Doe",
        email: "john.doe@example.com",
        password: hashedPassword,
        jobTitle: "Senior Developer",
        salary: 6000,
        benefits: 800,
        role: "employee",
        active: true
      },
      {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        password: hashedPassword,
        jobTitle: "Product Manager",
        salary: 7000,
        benefits: 1000,
        role: "employee",
        active: true
      },
      {
        name: "Mike Johnson",
        email: "mike.johnson@example.com",
        password: hashedPassword,
        jobTitle: "UI Designer",
        salary: 5500,
        benefits: 700,
        role: "employee",
        active: true
      }
    ];

    // Check for existing users and only insert new ones
    for (const employee of sampleEmployees) {
      const exists = await User.findOne({ email: employee.email });
      if (!exists) {
        await User.create(employee);
        // console.log(`Created employee: ${employee.name}`);
      }
    }
    
    // console.log("Sample employees process completed");
  } catch (error) {
    console.error("Error creating sample employees:", error);
  }
}

// Modify initializeMonthlyPayroll to create sample employees if none exist
export async function initializeMonthlyPayroll(): Promise<ApiResponse<PayrollResponse[]>> {
  try {
    await connectDB();

    const session = await getServerSession(authConfig);
    if (!session || !['hr', 'admin'].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    // Get all active employees from User model with role "employee"
    let employees = await User.find({ });
    console.log("employees", employees);
    if (!employees.length) {
      await createSampleEmployees();
      employees = await User.find({ role: "employee", active: true });
    }

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();

    // Create bulk operation array with proper type checking
    const bulkOps = employees.map(employee => {
      console.log("Employee ID type:", typeof employee.employeeId, "Value:", employee.employeeId); // Log employeeId type and value
      const totalAmount = Number(employee.salary || 0) + Number(employee.benefits || 0);
      
      return {
        updateOne: {
          filter: {
            employeeId: employee._id,
            month: currentMonth,
            year: currentYear
          },
          update: {
            $setOnInsert: {
              employeeId: employee._id,
              month: currentMonth,
              year: currentYear,
              amount: totalAmount,
              status: 'pending',
              payDate: null
            }
          },
          upsert: true
        }
      };
    });

    // Execute bulk operation only if we have valid operations
    if (bulkOps.length > 0) {
      console.log("Bulk operations:", bulkOps); // Log bulk operations
      const result = await Payroll.bulkWrite(bulkOps);
      console.log("Bulk write result:", result);
    }

    // Fetch the created/updated records
    const payrolls = await Payroll.find({
      // month: currentMonth,
      // year: currentYear
    });

    return ApiResponse.success(
      payrolls.map(payroll => ({
        id: payroll._id.toString(),
        employeeId: payroll.employeeId.toString(),
        month: payroll.month,
        year: payroll.year,
        amount: payroll.amount,
        status: payroll.status,
        payDate: payroll.payDate ? payroll.payDate.toISOString() : null,
        createdAt: payroll.createdAt.toISOString(),
        updatedAt: payroll.updatedAt.toISOString(),
      })),
      `Successfully processed payroll records for ${payrolls.length} employees`
    );

  } catch (error: any) {
    console.error("Payroll initialization error:", error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, `Failed to initialize monthly payroll: ${error.message}`);
  }
}
  
// Add this new wrapper function
export async function checkAndInitializePayroll() {
  try {
    const today = new Date();

    if (true) { // Temporary: always run initialization for testing
      const result = await initializeMonthlyPayroll();
      return {
        success: true,
        data: result?.data ? result.data.map(payroll => ({
          id: payroll.id,
          employeeId: payroll.employeeId,
          month: payroll.month,
          year: payroll.year,
          amount: payroll.amount,
          status: payroll.status,
          createdAt: payroll.createdAt,
          updatedAt: payroll.updatedAt
        })) : [],
        message: result?.message || "Payroll initialized"
      };
    }
    
    return null;
  } catch (error) {
    console.error("Error in checkAndInitializePayroll:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to initialize payroll'
    };
  }
}
  
export async function getEmployeePayrolls() {
  try {
    await connectDB();
    console.log("hello from server getEmployeePayrolls");
    const session = await getServerSession(authConfig);
    if (!session) {
      return { success: false, message: "Unauthorized" };
    }

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();

    // Get all employees with their payroll status
    const employees = await User.find({ 
      // role: "employee", 
      // active: true 
    }).lean();

    // Get all payrolls for current month
    const payrolls = await Payroll.find({
      // month: currentMonth,
      // year: currentYear
    }).lean();
    
    // Map employees with their payroll status
    const employeesWithPayroll = employees.map((emp) => {
      const employee = emp as unknown as DbEmployee;
      const payroll = payrolls.find(p => 
        p.employeeId.toString() === employee._id.toString()
      );

      return {
        id: employee.employeeId || '',
        name: employee.name || '',
        email: employee.email || '',
        jobTitle: employee.jobTitle || '',
        salary: employee.salary || 0,
        benefits: employee.benefits || 0,
        status: payroll ? payroll.status : 'unpaid',
        month: currentMonth,
        year: currentYear,
        payDate: payroll ? payroll.payDate : null // Include payDate
      };
    });

    return {
      success: true,
      data: employeesWithPayroll,
      message: "Employees retrieved successfully"
    };

  } catch (error) {
    // console.error("Error fetching employees:", error);
    return {
      success: false,
      message: "Failed to fetch employees",
      data: []
    };
  }
}
  
export async function getPendingPayrolls() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);
    if (!session || !['hr', 'admin'].includes(session.user.role)) {
      return { success: false, message: "Unauthorized" };
    }

    // First get pending payrolls
    const pendingPayrolls = await Payroll.find({ status: "pending" }).lean();
    
    // Get all employee IDs from pending payrolls
    const employeeIds = pendingPayrolls.map(p => p.employeeId);

    console.log("employeeIds", employeeIds);
    
    // Fetch employees and assert type
    const employees = (await User.find({ 
      _id: { $in: employeeIds },
    }).select('employeeId name jobTitle salary benefits').lean()) as unknown as DbEmployee[];

    console.log("employees", employees);


    const payrollsWithEmployees = pendingPayrolls.map(payroll => {
      const typedPayroll = payroll as unknown as PayrollDocument;
      const employee = employees.find(emp => 
        emp._id.toString() === typedPayroll.employeeId.toString()
      );
      
      return {
        id: (typedPayroll._id as unknown as string),
        employeeId: employee?.employeeId || '',
        name: employee?.name || '',
        jobTitle: employee?.jobTitle || '',
        baseSalary: employee?.salary || 0,
        benefit: employee?.benefits || 0,
        totalSalary: typedPayroll.amount || 0,
        payrollId: (typedPayroll._id as unknown as string),
        status: typedPayroll.status,
        payDate: typedPayroll.payDate || new Date()
      };
    });

    return {
      success: true,
      data: payrollsWithEmployees.map(payroll => ({
        id: payroll.id.toString(),
        employeeId: payroll.employeeId,
        name: payroll.name,
        jobTitle: payroll.jobTitle,
        baseSalary: payroll.baseSalary,
        benefit: payroll.benefit,
        totalSalary: payroll.totalSalary,
        payrollId: payroll.payrollId.toString(),
        status: payroll.status,
        payDate: payroll.payDate ? payroll.payDate.toISOString() : null,
      })),
      message: "Pending payrolls retrieved successfully"
    };

  } catch (error) {
    console.error("Error fetching pending payrolls:", error);
    return {
      success: false,
      message: "Failed to fetch pending payrolls",
      data: []
    };
  }
}

export async function updatePayrolls(payrollIds: string[]) {
  try {
    await connectDB();
    
    const session = await getServerSession(authConfig);
    if (!session || !['hr', 'admin'].includes(session.user.role)) {
      return { success: false, message: "Unauthorized" };
    }

    await Payroll.updateMany(
      { _id: { $in: payrollIds } },
      { $set: { status: 'paid', payDate: new Date() } }
    );

    return {
      success: true,
      message: "Payrolls updated successfully"
    };

  } catch (error) {
    console.error("Error updating payrolls:", error);
    return {
      success: false,
      message: "Failed to update payrolls"
    };
  }
}

export async function updatePayDate(payrollId: string, newDate: Date) {
  try {
    await connectDB();
    
    const session = await getServerSession(authConfig);
    if (!session || !['hr', 'admin'].includes(session.user.role)) {
      return { success: false, message: "Unauthorized" };
    }

    const payroll = await Payroll.findByIdAndUpdate(
      payrollId,
      { payDate: newDate },
      { new: true }
    );

    if (!payroll) {
      return { success: false, message: "Payroll not found" };
    }

    return {
      success: true,
      message: "Pay date updated successfully"
    };

  } catch (error) {
    console.error("Error updating pay date:", error);
    return {
      success: false,
      message: "Failed to update pay date"
    };
  }
}
  
  