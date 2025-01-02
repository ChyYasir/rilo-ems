"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from '@/lib/db';
import { Department } from '../db/models/departmentInfo';
import { revalidatePath } from 'next/cache';
import { Types } from 'mongoose';

export interface Department {
  id: string;
  name: string;
  departmentId: string;
  employees: number;
}

type DepartmentInput = Omit<Department, 'id'>;

function serializeDepartment(department: any): Department {
  return {
    id: (department._id as Types.ObjectId).toString(),
    name: department.name as string,
    departmentId: department.departmentId as string,
    employees: department.employees as number,
  };
}

export async function getDepartments(): Promise<Department[]> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new Error("Unauthorized");
    }

    const departments = await Department.find().select('-__v').lean();
    return departments.map((dept: any) => serializeDepartment(dept));
  } catch (error) {
    console.error("Error in getDepartments:", error);
    throw error;
  }
}

export async function addDepartment(data: DepartmentInput): Promise<Department> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    const allowedRoles = ['admin', 'hr'];
    if (!allowedRoles.includes(session.user.role)) {
      throw new Error("Unauthorized: Only admins and HR can manage departments");
    }

    const department = await Department.create(data);
    revalidatePath('/dashboard/settings/department');
    return serializeDepartment(department.toObject());
  } catch (error) {
    console.error("Error in addDepartment:", error);
    if (error instanceof Error && 'code' in error && error.code === 11000) {
      throw new Error("Department ID already exists");
    }
    throw error;
  }
}

export async function updateDepartment(departmentId: string, data: Partial<DepartmentInput>): Promise<Department> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    const allowedRoles = ['admin', 'hr'];
    if (!allowedRoles.includes(session.user.role)) {
      throw new Error("Unauthorized: Only admins and HR can manage departments");
    }

    const department = await Department.findOneAndUpdate(
      { departmentId },
      { $set: data },
      { new: true }
    ).select('-__v').lean();

    if (!department) {
      throw new Error("Department not found");
    }

    revalidatePath('/dashboard/settings/department');
    return serializeDepartment(department);
  } catch (error) {
    console.error("Error in updateDepartment:", error);
    throw error;
  }
}

export async function deleteDepartment(departmentId: string): Promise<Department> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    const allowedRoles = ['admin', 'hr'];
    if (!allowedRoles.includes(session.user.role)) {
      throw new Error("Unauthorized: Only admins and HR can manage departments");
    }

    const department = await Department.findOneAndDelete({ departmentId }).lean();
    if (!department) {
      throw new Error("Department not found");
    }

    revalidatePath('/dashboard/settings/department');
    return serializeDepartment(department);
  } catch (error) {
    console.error("Error in deleteDepartment:", error);
    throw error;
  }
} 