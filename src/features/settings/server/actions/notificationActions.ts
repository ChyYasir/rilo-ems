"use server";

import { NotificationSetting, NotificationSettingsResponse, UpdateNotificationSettingsResponse, NotificationSettingsDocument } from "../../types/notification";
import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import { NotificationSettings } from "../models/notification";
import { ApiError } from "@/lib/exceptions/api-error";

// Define default settings outside of the function to avoid recreation
const DEFAULT_SETTINGS: NotificationSetting[] = [
  {
    id: "leave",
    title: "Leave Requests",
    description: "Notifications for leave requests and approvals",
    emailEnabled: true,
    pushEnabled: true,
  },
  {
    id: "attendance",
    title: "Attendance Updates",
    description: "Daily attendance check-in/out notifications",
    emailEnabled: true,
    pushEnabled: false,
  },
  {
    id: "payroll",
    title: "Payroll",
    description: "Monthly salary and payroll notifications",
    emailEnabled: true,
    pushEnabled: true,
  },
  {
    id: "bills",
    title: "Bills & Expenses",
    description: "Bill submission and approval notifications",
    emailEnabled: true,
    pushEnabled: false,
  },
  {
    id: "announcements",
    title: "Company Announcements",
    description: "Important company-wide announcements",
    emailEnabled: true,
    pushEnabled: true,
  },
];

export async function getNotificationSettings(): Promise<NotificationSettingsResponse> {
  let session;
  
  try {
    session = await getServerSession(authConfig);
    if (!session?.user?.email) {
      throw new ApiError(401, "Unauthorized");
    }

    await connectDB();

    const settings = await NotificationSettings.findOne({ 
      userId: session.user.email 
    }).lean() as NotificationSettingsDocument | null;

    if (!settings) {
      // Create default settings for the user
      await NotificationSettings.create({
        userId: session.user.email,
        settings: DEFAULT_SETTINGS,
        createdAt: new Date(),
      });

      return { 
        success: true, 
        message: "Default settings created", 
        data: DEFAULT_SETTINGS 
      };
    }

    // Ensure we're returning a plain object with just the required fields
    return { 
      success: true, 
      message: "Settings retrieved", 
      data: settings.settings.map((setting) => ({
        id: setting.id,
        title: setting.title,
        description: setting.description,
        emailEnabled: setting.emailEnabled,
        pushEnabled: setting.pushEnabled
      }))
    };
  } catch (error) {
    console.error("Error getting notification settings:", error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to get notification settings");
  }
}

export async function updateNotificationSettings(
  settings: NotificationSetting[]
): Promise<UpdateNotificationSettingsResponse> {
  let session;
  
  try {
    session = await getServerSession(authConfig);
    if (!session?.user?.email) {
      throw new ApiError(401, "Unauthorized");
    }

    await connectDB();

    const updatedDoc = await NotificationSettings.findOneAndUpdate(
      { userId: session.user.email },
      { 
        $set: { 
          settings: settings.map((setting: NotificationSetting) => ({
            id: setting.id,
            title: setting.title,
            description: setting.description,
            emailEnabled: setting.emailEnabled,
            pushEnabled: setting.pushEnabled
          })),
          updatedAt: new Date()
        }
      },
      { 
        upsert: true, 
        new: true,
        runValidators: true,
        lean: true
      }
    );

    if (!updatedDoc) {
      throw new ApiError(500, "Failed to update settings");
    }

    return { 
      success: true, 
      message: "Settings updated successfully" 
    };
  } catch (error) {
    console.error("Error updating notification settings:", error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update notification settings");
  }
} 