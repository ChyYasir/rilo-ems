"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import { NotificationSettings } from "../models/notification";
import { ApiError } from "@/lib/exceptions/api-error";
import { getNotificationSettings } from "../db/index";
import { NotificationSetting, UpdateNotificationSettingsResponse } from "../../types/notification";

export async function updateNotificationSettings(
  settings: NotificationSetting[]
): Promise<UpdateNotificationSettingsResponse> {
  let session;
  
  try {
    session = await getServerSession(authConfig);
    console.log("Session data:", session);
    
    if (!session?.user?.id) {
      console.error("No user ID in session");
      throw new ApiError(401, "Unauthorized");
    }

    await connectDB();
    console.log("Connected to DB, updating settings for user:", session.user.id);
    console.log("Settings to update:", JSON.stringify(settings, null, 2));

    const updatedDoc = await NotificationSettings.findOneAndUpdate(
      { userId: session.user.id },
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

    console.log("Database response:", JSON.stringify(updatedDoc, null, 2));

    if (!updatedDoc) {
      console.error("No document returned from database update");
      throw new ApiError(500, "Failed to update settings");
    }

    return { 
      success: true, 
      message: "Settings updated successfully" 
    };
  } catch (error) {
    console.error("Error in updateNotificationSettings:", error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update notification settings");
  }
}

export async function fetchNotificationSettings() {
  try {
    const response = await getNotificationSettings();
    const plainResponse = JSON.parse(JSON.stringify(response));
    if (!plainResponse.data) {
      plainResponse.data = { settings: [] };
    } else if (!Array.isArray(plainResponse.data.settings)) {
      plainResponse.data.settings = [];
    }
    return plainResponse;
  } catch (error) {
    console.error("Error fetching notification settings:", error);
    throw error;
  }
} 