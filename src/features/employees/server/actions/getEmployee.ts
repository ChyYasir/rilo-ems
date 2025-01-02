"use server";

import dbConnect from "@/features/employees/server/db";
import User, { IUser } from "@/models/modelUser";
import { Employee } from "../../types/employee";

function convertToEmployee(user: IUser): Employee {
  const joiningDate = user.joiningDate
    ? new Date(user.joiningDate)
    : new Date();

  return {
    id: user.employeeId,
    name: user.name,
    email: user.email,
    phone: user.phone,
    department: user.department || "",
    team: user.team || "",
    jobTitle: user.jobTitle,
    employmentStatus: user.employeeStatus,
    joiningDate: joiningDate,
    currency: user.currency,
    baseSalary: user.baseSalary,
    benefit: user.benefits,
    totalSalary: user.totalSalary,
    reportingManagerId: user.reportingManagerId || "",
    emergencyContact: user.emergencyContact,
    presentAddress: user.presentAddress,
    permanentAddress: user.permanentAddress,
    dob: user.dateOfBirth
      ? new Date(user.dateOfBirth).toISOString()
      : undefined,
    bankName: user.bankDetails?.bankName,
    accountNo: user.bankDetails?.accountNumber,
    branch: user.bankDetails?.branchName,
    tiin: user.tin,
    photo: user.image,
  };
}

export async function getEmployee(employeeId: string) {
  try {
    await dbConnect();

    const user = await User.findOne({ employeeId, isActive: true });

    if (!user) {
      return { success: false, error: "Employee not found" };
    }

    const employee = convertToEmployee(user.toObject());
    return { success: true, data: employee };
  } catch (error) {
    console.error("Failed to fetch employee:", error);
    return { success: false, error: "Failed to fetch employee" };
  }
}
