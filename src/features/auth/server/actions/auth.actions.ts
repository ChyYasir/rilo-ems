"use server";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User, {
  generatePassword,
} from "@/features/auth/server/db/models/user.model";
import { ApiError } from "@/lib/exceptions/api-error";
import { IUser, UserRole, EmployeeStatus } from "@/types/user";
import connectDB from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

interface RegisterEmployeeData {
  name: string;
  email: string;
  phone?: string;
  department?: string;
  jobTitle?: string;
  joiningDate?: Date;
  salary?: number;
  employeeStatus?: EmployeeStatus;
  reportingManagerId?: string;
}

export async function registerEmployee(
  userData: RegisterEmployeeData,
  hrToken: string
) {
  await connectDB();

  try {
    const decoded = jwt.verify(hrToken, JWT_SECRET) as { role: UserRole };
    if (decoded.role !== "hr") {
      throw ApiError.unauthorized("Only HR can register employees");
    }
  } catch (error) {
    console.error(error);
    throw ApiError.unauthorized("Invalid or expired token");
  }

  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw ApiError.badRequest("Email already exists");
  }

  const password = generatePassword();
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    ...userData,
    password: hashedPassword,
    role: "employee",
  });

  return {
    user: { ...user.toJSON(), password: undefined },
    credentials: {
      employeeId: user.employeeId,
      password,
    },
  };
}

export async function login(email: string, password: string) {
  await connectDB();

  const user = await User.findOne({ email });
  if (!user) {
    throw ApiError.unauthorized("Invalid credentials");
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw ApiError.unauthorized("Invalid credentials");
  }

  return generateToken(user);
}

function generateToken(user: IUser) {
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: "1d" }
  );
  return { token, user: { ...user.toJSON(), password: undefined } };
}
