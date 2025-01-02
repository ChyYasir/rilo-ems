import { connectToDatabase } from "../utils/db";
import Leave from "../models/leave";
import User from "@/models/modelUser";
import mongoose from "mongoose";

// Get all leaves with pagination
export async function getAllLeaves(page = 1, limit = 10) {
  try {
    await connectToDatabase();
    const skip = (page - 1) * limit;

    const leaves = await Leave.find()
      .populate("employeeId")
      .populate("submittedTo")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Leave.countDocuments();

    return {
      success: true,
      data: leaves,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    return { success: false, error: "Failed to fetch leaves" };
  }
}

// Get leave by ID
export async function getLeaveById(id: string) {
  try {
    await connectToDatabase();
    const leave = await Leave.findById(id)
      .populate("employeeId")
      .populate("submittedTo");

    if (!leave) {
      return { success: false, error: "Leave not found" };
    }

    return { success: true, data: leave };
  } catch (error) {
    return { success: false, error: "Failed to fetch leave" };
  }
}

// Get leaves by employee ID
export async function getLeavesByEmployeeId(
  employeeId: string,
  page = 1,
  limit = 10
) {
  try {
    await connectToDatabase();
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
    console.error(
      "Database error:",
      error instanceof Error ? error.message : error
    );
    return { success: false, error: "Failed to fetch employee leaves" };
  }
}

// Get pending leaves
export async function getPendingLeaves(page = 1, limit = 10) {
  try {
    await connectToDatabase();
    const skip = (page - 1) * limit;

    const leaves = await Leave.find({ status: "Pending" })
      .populate("employeeId")
      .populate("submittedTo")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Leave.countDocuments({ status: "Pending" });

    return {
      success: true,
      data: leaves,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    return { success: false, error: "Failed to fetch pending leaves" };
  }
}
