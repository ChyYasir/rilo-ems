"use server"

import { Session, AuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import Attendance from "../models/attendanceModel";
import User from "@/models/modelUser";
import { startOfDay, endOfDay } from "date-fns";
import { Types } from "mongoose";

interface UserDocument {
  _id: Types.ObjectId;
  name: string;
}

interface AttendanceDocument {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  inTime: Date;
  outTime: Date | null;
  checkIn: boolean;
  checkOut: boolean;
  __v: number;
}

export async function getTodayAttendanceAction() {
  try {
    const session = await getServerSession(authConfig as AuthOptions);
    if (!session?.user?.role || session.user.role !== "hr") {
      throw new Error("Unauthorized: Only HR can access this data");
    }

    await connectDB();
    const today = new Date();
    
    const attendances = await Attendance.find({
      inTime: {
        $gte: startOfDay(today),
        $lte: endOfDay(today)
      }
    }).lean() as AttendanceDocument[];

    const attendanceWithUserDetails = await Promise.all(
      attendances.map(async (attendance) => {
        const userDoc = await User.findById(attendance.userId).lean();
        const user = userDoc as unknown as { name: string };
        
        if (!user || !user.name) {
          return {
            _id: attendance._id.toString(),
            userId: attendance.userId.toString(),
            inTime: attendance.inTime.toISOString(),
            outTime: attendance.outTime ? attendance.outTime.toISOString() : null,
            checkIn: attendance.checkIn,
            checkOut: attendance.checkOut,
            __v: attendance.__v,
            employeeName: 'Unknown User'
          };
        }

        return {
          _id: attendance._id.toString(),
          userId: attendance.userId.toString(),
          inTime: attendance.inTime.toISOString(),
          outTime: attendance.outTime ? attendance.outTime.toISOString() : null,
          checkIn: attendance.checkIn,
          checkOut: attendance.checkOut,
          __v: attendance.__v,
          employeeName: user.name
        };
      })
    );

    return { success: true, data: attendanceWithUserDetails };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch attendance"
    };
  }
}

export async function updateAttendanceStatusAction(
  attendanceId: string,
  type: 'checkIn' | 'checkOut'
) {
  try {
    const session = await getServerSession(authConfig as AuthOptions);
    if (!session?.user?.role || session.user.role !== "hr") {
      throw new Error("Unauthorized: Only HR can perform this action");
    }

    await connectDB();
    const attendance = await Attendance.findById(attendanceId);
    
    if (!attendance) {
      throw new Error("Attendance record not found");
    }

    attendance[type] = true;
    await attendance.save();

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update attendance"
    };
  }
} 