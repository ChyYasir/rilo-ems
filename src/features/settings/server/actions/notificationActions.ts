"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import { NotificationSettings } from "../models/notification";
import { ApiError } from "@/lib/exceptions/api-error";
import { getNotificationSettings } from "../db/index";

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

export async function fetchNotificationSettings() {
  try {
    const response = await getNotificationSettings();
    return response;
  } catch (error) {
    console.error("Error fetching notification settings:", error);
    throw error;
  }
} 