"use server";

import connectDB from "@/lib/db";
import User, { IUser, generatePassword } from "@/models/modelUser";
import { FormData as EmployeeFormData } from "../../components/add-employee-form";
import { Employee } from "../../types/employee";
import bcrypt from "bcryptjs";

function convertToEmployee(user: IUser): Employee {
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

interface AddEmployeeResponse {
  success: boolean;
  data?: Employee;
  password?: string;
  error?: string;
}

export async function addEmployee(
  employeeData: EmployeeFormData
): Promise<AddEmployeeResponse> {
  try {
    await connectDB();

    const plainPassword = generatePassword(); // Generate a plain password
    const hashedPassword = await bcrypt.hash(plainPassword, 10); // Hash the password

    const { benefits, employmentStatus, baseSalary, ...restEmployeeData } =
      employeeData;

    const userData = {
      ...restEmployeeData,
      password: hashedPassword,
      employeeStatus:
        employmentStatus === "Full-Time" ? "Full-Time" : "Part-Time",
      role: "employee" as const,
      isActive: true,
      baseSalary: Number(baseSalary) || 0,
      benefits: Number(benefits) || 0,
      totalSalary: (Number(baseSalary) || 0) + (Number(benefits) || 0),
    };

    const newUser = new User(userData);
    const savedUser = await newUser.save();
    const plainUser = convertToEmployee(savedUser.toObject());

    return {
      success: true,
      data: plainUser,
      password: plainPassword, // Return the plain password to show to admin
    };
  } catch (error) {
    console.error("Failed to add employee:", error);
    return { success: false, error: "Failed to add employee" };
  }
}
