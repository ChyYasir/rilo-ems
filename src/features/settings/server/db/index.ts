import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import { ApiError } from "@/lib/exceptions/api-error";
import { SmtpSettings } from "@/features/settings/server/models/smtp";
import User, { IUser } from "@/models/modelUser";
import { NotificationSettings } from "../models/notification";

// Define a proper type for the settings
interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
}

interface NotificationSettingsDocument {
  _id: string;
  settings: NotificationSetting[];
}

export async function getSmtpSettings() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Only administrators and HR can view SMTP settings");
    }

    const settings = await SmtpSettings.findOne().lean();
    
    if (!settings) {
      return {
        success: true,
        data: {
          host: "",
          port: 587,
          username: "",
          password: "",
          encryption: "none",
          fromEmail: "",
          fromName: "",
        }
      };
    }

    return {
      success: true,
      data: settings
    };
  } catch (error) {
    console.error('Get SMTP settings error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch SMTP settings");
  }
}

export async function getUserProfile() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.email) {
      throw new ApiError(401, "You must be logged in to view profile");
    }

    const user = await User.findOne({ email: session.user.email }).lean<IUser>();
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return {
      success: true,
      data: user
    };
  } catch (error) {
    console.error('Get user profile error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch user profile");
  }
}

export async function getSecuritySettings() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.email) {
      throw new ApiError(401, "You must be logged in to view security settings");
    }

    const user = await User.findOne({ email: session.user.email }).lean<IUser>();
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return {
      success: true,
      data: {
        twoFactorEnabled: false, // Placeholder for future implementation
        lastPasswordChange: user.updatedAt,
        lastLoginAttempt: new Date(),
        failedLoginAttempts: 0,
        accountLocked: false
      }
    };
  } catch (error) {
    console.error('Get security settings error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch security settings");
  }
}

export async function getNotificationSettings() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.id) {
      throw new ApiError(401, "You must be logged in to view notification settings");
    }

    const settings = await NotificationSettings.findOne({ userId: session.user.id }).lean<NotificationSettingsDocument>();
    if (settings) {
      // Convert MongoDB ObjectIDs to strings
      settings._id = settings._id.toString();
      settings.settings = settings.settings.map(setting => ({
        ...setting,
        id: setting.id.toString(),
      }));
    }

    return {
      success: true,
      data: settings || {
        userId: session.user.id,
        emailNotifications: true,
        pushNotifications: true,
        smsNotifications: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    };
  } catch (error) {
    console.error('Get notification settings error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch notification settings");
  }
} 