"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import { ApiError } from "@/lib/exceptions/api-error";
import User from "@/models/modelUser";
import bcrypt from "bcryptjs";

export async function changePassword(currentPassword: string, newPassword: string) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    // Get current user
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      throw new ApiError(400, "Current password is incorrect");
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await User.findByIdAndUpdate(user._id, {
      password: hashedPassword
    });

    return {
      success: true,
      message: "Password updated successfully"
    };
  } catch (error) {
    console.error('Change password error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to change password");
  }
} 