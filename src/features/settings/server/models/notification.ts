'use server';

import mongoose from "mongoose";
import { NotificationSetting } from "../../types/notification";

const notificationSettingSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  emailEnabled: { type: Boolean, default: true },
  pushEnabled: { type: Boolean, default: false }
});

const notificationSettingsSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  settings: [notificationSettingSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export const NotificationSettings = mongoose.models.NotificationSettings || 
  mongoose.model('NotificationSettings', notificationSettingsSchema); 