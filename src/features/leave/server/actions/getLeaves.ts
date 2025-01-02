"use server";

import { connectToDatabase } from "../utils/db";
import Leave from "../models/leave";
import User from "@/models/modelUser";
import mongoose from "mongoose";
import { unstable_cache } from "next/cache";

export async function fetchEmployeeLeaves(
  employeeId: string,
  page: number,
  limit: number
) {
  const getCachedLeaves = unstable_cache(
    async () => {
      try {
        await connectToDatabase();

        if (!mongoose.Types.ObjectId.isValid(employeeId)) {
          console.error("Invalid employee ID:", employeeId);
          return { success: false, error: "Invalid employee ID" };
        }

        const skip = (page - 1) * limit;

        const leaves = await Leave.find({ employeeId })
          .populate({
            path: "employeeId",
            model: User,
            select: "name email jobTitle department -_id",
          })
          .populate({
            path: "submittedTo",
            model: User,
            select: "name -_id",
          })
          .select("-__v")
          .lean()
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit);

        const total = await Leave.countDocuments({ employeeId });

        return {
          success: true,
          data: JSON.parse(JSON.stringify(leaves)),
          pagination: {
            total,
            page,
            pages: Math.ceil(total / limit),
          },
        };
      } catch (error) {
        console.error("Server action error:", error);
        return { success: false, error: "Failed to fetch employee leaves" };
      }
    },
    [`employee-leaves-${employeeId}-${page}-${limit}`],
    {
      revalidate: 30, // Cache for 30 seconds
      tags: [`employee-leaves-${employeeId}`], // Tag for cache invalidation
    }
  );

  return getCachedLeaves();
}

export async function fetchLeaveById(leaveId: string) {
  try {
    await connectToDatabase();

    if (!mongoose.Types.ObjectId.isValid(leaveId)) {
      return { success: false, error: "Invalid leave ID" };
    }

    const leave = await Leave.findById(leaveId)
      .populate({
        path: "employeeId",
        model: User,
        select: "name email jobTitle department -_id",
      })
      .populate({
        path: "submittedTo",
        model: User,
        select: "name -_id",
      })
      .lean();

    if (!leave) {
      return { success: false, error: "Leave not found" };
    }

    return { success: true, data: JSON.parse(JSON.stringify(leave)) };
  } catch (error) {
    console.error("Server action error:", error);
    return { success: false, error: "Failed to fetch leave details" };
  }
}

export async function fetchPendingLeaves(
  page = 1,
  limit = 10,
  userRole: string,
  userId: string
) {
  try {
    await connectToDatabase();
    const skip = (page - 1) * limit;

    // Base query for pending status
    let query: { status: string; submittedTo?: string } = { status: "Pending" };

    // If role is manager or department head, only show leaves submitted to them
    if (userRole === "manager" || userRole === "department_head") {
      query = { ...query, submittedTo: userId };
    }
    // For admin and hr, show all pending leaves
    // For other roles, show no leaves (empty array will be returned)
    if (!["admin", "hr", "manager", "department_head"].includes(userRole)) {
      return {
        success: true,
        data: [],
        pagination: { total: 0, page, pages: 0 },
      };
    }

    const leaves = await Leave.find(query)
      .populate({
        path: "employeeId",
        model: User,
        select: "name email jobTitle department",
      })
      .populate({
        path: "submittedTo",
        model: User,
        select: "name",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Leave.countDocuments(query);

    return {
      success: true,
      data: JSON.parse(JSON.stringify(leaves)),
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    console.error("Server action error:", error);
    return { success: false, error: "Failed to fetch pending leaves" };
  }
}
