"use server";

import connectDB from "@/lib/db";
import User, { IUser } from "@/models/modelUser";
import { Employee, EmploymentStatus } from "../../types/employee";

function convertToEmployee(user: IUser): Employee {
  return {
    id: user.employeeId,
    name: user.name,
    email: user.email,
    phone: user.phone,
    department: user.department || "",
    team: user.team || "",
    jobTitle: user.jobTitle,
    employmentStatus: user.employeeStatus as EmploymentStatus,
    joiningDate: user.joiningDate,
    currency: user.currency,
    baseSalary: user.baseSalary,
    benefits: user.benefits,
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

export async function updateEmployee(
  employeeId: string,
  data: {
    department: string;
    team: string;
    jobTitle: string;
    employmentStatus: string;
    joiningDate: string;
    currency: string;
    baseSalary: number;
    benefits: number;
    totalSalary: number;
    reportingManagerId: string;
  }
) {
  try {
    await connectDB();
    console.log("Updating employee with ID:", employeeId, "Data:", data);

    const updateData = {
      department: data.department,
      team: data.team,
      jobTitle: data.jobTitle,
      employeeStatus: data.employmentStatus,
      joiningDate: new Date(data.joiningDate),
      currency: data.currency,
      baseSalary: Number(data.baseSalary) || 0,
      benefits: Number(data.benefits) || 0,
      totalSalary:
        (Number(data.baseSalary) || 0) + (Number(data.benefits) || 0),
      reportingManagerId: data.reportingManagerId,
    };

    const updatedUser = await User.findOneAndUpdate(
      { employeeId },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      console.error("Employee not found with ID:", employeeId);
      return { success: false, error: "Employee not found" };
    }

    const employee = convertToEmployee(updatedUser.toObject());
    console.log("Successfully updated employee:", employee);
    return { success: true, data: employee };
  } catch (error) {
    console.error("Failed to update employee:", error);
    return { success: false, error: "Failed to update employee" };
  }
}
