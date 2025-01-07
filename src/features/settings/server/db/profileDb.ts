"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import User from "@/models/modelUser";
import { ApiError } from "@/lib/exceptions/api-error";
import { PlainUser } from "../../types/profile";
import { convertToPlainObject } from "../../utils/profileUtils";

export async function getUserProfile() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    const user = await User.findOne(
      { email: session.user.email },
      {},
      { lean: true }
    ) as PlainUser | null;

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const responseData = convertToPlainObject(user);
    console.log('Server-side User Data:', responseData);

    const response = {
      success: true,
      data: {
        _id: responseData._id,
        email: responseData.email,
        role: responseData.role,
        isActive: responseData.isActive,
        personalInfo: {
          name: responseData.name,
          phone: responseData.phone,
          emergencyContact: responseData.emergencyContact,
          presentAddress: responseData.presentAddress,
          permanentAddress: responseData.permanentAddress,
          dateOfBirth: responseData.dateOfBirth,
          gender: responseData.gender,
          bloodGroup: responseData.bloodGroup,
          image: responseData.image
        },
        employeeInfo: {
          employeeId: responseData.employeeId,
          jobTitle: responseData.jobTitle,
          department: responseData.department,
          team: responseData.team,
          employeeStatus: responseData.employeeStatus,
          reportingManagerId: responseData.reportingManagerId,
          joiningDate: responseData.joiningDate
        },
        paymentInfo: {
          bankDetails: responseData.bankDetails,
          tin: responseData.tin
        },
        createdAt: responseData.createdAt,
        updatedAt: responseData.updatedAt
      }
    };

    return JSON.parse(JSON.stringify(response));
  } catch (error) {
    console.error('Get user profile error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch user profile");
  }
} 