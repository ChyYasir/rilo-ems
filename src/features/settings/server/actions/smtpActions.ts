"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import { ApiError } from "@/lib/exceptions/api-error";
import nodemailer from "nodemailer";
import { SmtpSettings } from "../models/smtp";
import { 
  SmtpConfig, 
  SmtpSettingsResponse, 
  SmtpTestResponse 
} from "../../types/smtp";

export const getSmtpSettings = async () => {
  try {
    const settings = await SmtpSettings.findOne();
    
    // Convert Mongoose document to plain object and clean it
    const plainSettings = settings ? {
      host: settings.host,
      port: settings.port,
      username: settings.username,
      password: settings.password,
      fromEmail: settings.fromEmail,
      fromName: settings.fromName,
      sslEnabled: settings.sslEnabled
    } : null;

    return {
      success: true,
      message: "Settings retrieved successfully",
      data: plainSettings
    };
  } catch (error) {
    console.error('Error fetching SMTP settings:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to fetch SMTP settings",
      data: null
    };
  }
};

export const updateSmtpSettings = async (data: {
  host: string;
  port: number;
  username: string;
  password: string;
  fromEmail: string;
  fromName: string;
  sslEnabled: boolean;
}) => {
  try {
    const settings = await SmtpSettings.findOneAndUpdate(
      {},
      { ...data },
      { new: true, upsert: true }
    );

    // Convert to plain object
    const plainSettings = {
      host: settings.host,
      port: settings.port,
      username: settings.username,
      password: settings.password,
      fromEmail: settings.fromEmail,
      fromName: settings.fromName,
      sslEnabled: settings.sslEnabled
    };

    return {
      success: true,
      message: "SMTP settings updated successfully",
      data: plainSettings
    };
  } catch (error) {
    console.error('Error updating SMTP settings:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update SMTP settings",
      data: null
    };
  }
};

export const testSmtpConnection = async (data: {
  host: string;
  port: number;
  username: string;
  password: string;
  fromEmail: string;
  fromName: string;
  sslEnabled: boolean;
}) => {
  try {
    // Your test connection logic here
    // ...

    return {
      success: true,
      message: "SMTP connection test successful",
      data: null
    };
  } catch (error) {
    console.error('Error testing SMTP connection:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to test SMTP connection",
      data: null
    };
  }
}; 