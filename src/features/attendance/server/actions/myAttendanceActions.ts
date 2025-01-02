"use server"

import { Session, AuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import Attendance from "../models/attendanceModel";
import { startOfDay, endOfDay } from "date-fns";
import { Types } from "mongoose";

interface AttendanceDocument {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  inTime: Date;
  outTime: Date | null;
  checkIn: boolean;
  checkOut: boolean;
  __v: number;
}

export async function getMyAttendanceByDateAction(date: Date) {
  try {
    const session = await getServerSession(authConfig as AuthOptions);
    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    await connectDB();
    
    const attendances = await Attendance.find({
      userId: session.user.id,
      inTime: {
        $gte: startOfDay(date),
        $lte: endOfDay(date)
      }
    }).lean() as AttendanceDocument[];

    const formattedAttendances = attendances.map(attendance => ({
      _id: attendance._id.toString(),
      inTime: attendance.inTime.toISOString(),
      outTime: attendance.outTime ? attendance.outTime.toISOString() : null,
      checkIn: attendance.checkIn,
      checkOut: attendance.checkOut,
    }));

    return { success: true, data: formattedAttendances };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch attendance"
    };
  }
} 