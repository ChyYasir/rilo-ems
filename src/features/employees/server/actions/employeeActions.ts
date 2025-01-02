"use server";

import dbConnect from "@/features/employees/server/db";
import User from "@/models/modelUser";
import { Employee } from "../../types/employee";

interface QueryParams {
  search?: string;
  department?: string;
  employmentStatus?: string;
  page?: number;
  limit?: number;
}

interface MongoQuery {
  isActive: boolean;
  $or?: { [key: string]: { $regex: string; $options: string } }[];
  department?: string;
  employeeStatus?: string;
}

function convertToEmployee(user: any): Employee {
  return {
    id: user.employeeId,
    name: user.name,
    email: user.email,
    phone: user.phone,
    department: user.department || "",
    team: user.team || "",
    jobTitle: user.jobTitle,
    employmentStatus: user.employeeStatus,
    joiningDate: user.joiningDate,
    currency: user.currency,
    baseSalary: user.baseSalary,
    benefit: user.benefits,
    totalSalary: user.totalSalary,
    reportingManagerId: user.reportingManagerId || "",
    emergencyContact: user.emergencyContact,
    presentAddress: user.presentAddress,
    permanentAddress: user.permanentAddress,
    dob: user.dateOfBirth?.toISOString(),
    bankName: user.bankDetails?.bankName,
    accountNo: user.bankDetails?.accountNumber,
    branch: user.bankDetails?.branchName,
    tiin: user.tin,
    photo: user.image,
  };
}

export async function getEmployees(params: QueryParams) {
  try {
    await dbConnect();
    console.log("Fetching employees with params:", params);

    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const query: MongoQuery = { isActive: true };

    if (params.search) {
      query.$or = [
        { name: { $regex: params.search, $options: "i" } },
        { email: { $regex: params.search, $options: "i" } },
      ];
    }

    if (params.department) {
      query.department = params.department;
    }

    if (params.employmentStatus) {
      query.employeeStatus =
        params.employmentStatus === "Full Time"
          ? "Full-Time"
          : params.employmentStatus === "Part Time"
          ? "Part-Time"
          : params.employmentStatus;
    }

    // Get total count for pagination
    const totalCount = await User.countDocuments(query);

    // Get paginated results
    const users = await User.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const employees = users.map((user) => convertToEmployee(user.toObject()));

    return {
      success: true,
      data: employees,
      pagination: {
        total: totalCount,
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
      },
    };
  } catch (error) {
    console.error("Failed to fetch employees:", error);
    return {
      success: false,
      error: "Failed to fetch employees",
      data: [],
      pagination: { total: 0, page: 1, limit: 10, totalPages: 0 },
    };
  }
}

export async function deleteEmployees(ids: string[]) {
  try {
    await dbConnect();
    console.log("Deleting employees with IDs:", ids);

    // Actually delete the documents from MongoDB
    const result = await User.deleteMany({ employeeId: { $in: ids } });

    console.log("Delete result:", result);

    if (result.deletedCount === 0) {
      console.error("No employees were deleted");
      return { success: false, error: "No employees were deleted" };
    }

    return { success: true, deletedCount: result.deletedCount };
  } catch (error) {
    console.error("Failed to delete employees:", error);
    return { success: false, error: "Failed to delete employees" };
  }
}
