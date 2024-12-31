"use server";

import bcrypt from "bcryptjs";
import { generatePassword } from "@/models/user.model";
import User from "@/models/user.model";
import { ApiError } from "@/lib/exceptions/api-error";
import { ApiResponse } from "@/lib/api/api-response";
import { RegisterEmployeeData } from "@/types/user";
import { LoginResponse, RegisterResponse } from "@/features/auth/types";
import connectDB from "@/lib/db";
import { getServerSession } from "next-auth";
import { authConfig } from "@/features/auth/config/auth.config";

export async function registerEmployee(
  userData: RegisterEmployeeData
): Promise<ApiResponse<RegisterResponse>> {
  try {
    await connectDB();

    const session = await getServerSession(authConfig);
    if (!session || session.user.role !== "hr") {
      throw new ApiError(401, "Unauthorized");
    }

    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new ApiError(400, "Email already exists");
    }

    const password = generatePassword();
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      ...userData,
      password: hashedPassword,
      role: "employee",
    });

    return ApiResponse.success(
      {
        user: { ...user.toJSON(), password: undefined },
        credentials: {
          employeeId: user.employeeId,
          password,
        },
      },
      "Employee registered successfully"
    );
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to register employee");
  }
}

export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {
  try {
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new ApiError(401, "Invalid credentials");
    }

    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
    };
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Login failed");
  }
}
