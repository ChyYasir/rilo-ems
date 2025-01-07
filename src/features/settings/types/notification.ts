import { Document } from "mongoose";

export interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
}

export interface NotificationSettingsDocument extends Document {
  userId: string;
  settings: NotificationSetting[];
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationSettingsResponse {
  success: boolean;
  message: string;
  data?: NotificationSetting[];
}

export interface UpdateNotificationSettingsResponse {
  success: boolean;
  message: string;
}

export interface NotificationSettingsState {
  settings: NotificationSetting[];
  loading: boolean;
  error?: string;
} 