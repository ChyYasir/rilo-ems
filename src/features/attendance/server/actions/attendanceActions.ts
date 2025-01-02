"use server"

import { Session, AuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import Attendance from "../models/attendanceModel";
import { startOfDay, endOfDay } from "date-fns";

export async function createCheckInRequest() {
  try {
    const session = await getServerSession(authConfig as AuthOptions);
    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    await connectDB();

    // Check if user already has an attendance record for today
    const today = new Date();
    const existingAttendance = await Attendance.findOne({
      userId: session.user.id,
      createdAt: {
        $gte: startOfDay(today),
        $lte: endOfDay(today)
      }
    });

    if (existingAttendance) {
      return {
        success: false,
        error: "You have already requested attendance for today"
      };
    }

    // Create new attendance record
    const attendance = new Attendance({
      userId: session.user.id,
      inTime: new Date(),
    });
    await attendance.save();

    return {
      success: true,
      message: "Check-in request submitted successfully"
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to submit check-in request"
    };
  }
}

export async function createCheckOutRequest() {
  try {
    const session = await getServerSession(authConfig as AuthOptions);
    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    await connectDB();

    // Find today's attendance record for the user
    const today = new Date();
    const existingAttendance = await Attendance.findOne({
      userId: session.user.id,
      inTime: {
        $gte: startOfDay(today),
        $lte: endOfDay(today)
      },
      outTime: null // Ensure no check-out exists
    });

    if (!existingAttendance) {
      return {
        success: false,
        error: "No check-in record found for today"
      };
    }

    // Update the attendance record with check-out time
    existingAttendance.outTime = new Date();
    await existingAttendance.save();

    return {
      success: true,
      message: "Check-out request submitted successfully"
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to submit check-out request"
    };
  }
} 