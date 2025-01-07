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

export async function updateSmtpSettings(data: SmtpConfig): Promise<SmtpSettingsResponse> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Only administrators and HR can update SMTP settings");
    }

    // Update or create SMTP settings
    const settings = await SmtpSettings.findOneAndUpdate(
      {},
      {
        ...data,
        updatedAt: new Date()
      },
      { upsert: true, new: true }
    );

    return {
      success: true,
      message: "SMTP settings updated successfully",
      data: settings
    };
  } catch (error) {
    console.error('Update SMTP settings error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update SMTP settings");
  }
}

export async function getSmtpSettings(): Promise<SmtpSettingsResponse> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Only administrators and HR can view SMTP settings");
    }

    const settings = await SmtpSettings.findOne();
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

export async function testSmtpConnection(config: SmtpConfig): Promise<SmtpTestResponse> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Only administrators and HR can test SMTP settings");
    }

    // Create test transporter
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.sslEnabled,
      auth: {
        user: config.username,
        pass: config.password
      }
    });

    // Send test email to admin
    await transporter.sendMail({
      from: `"${config.fromName}" <${config.fromEmail}>`,
      to: session.user.email,
      subject: "SMTP Test Email",
      text: "This is a test email to verify SMTP settings.",
      html: `
        <h2>SMTP Test Successful</h2>
        <p>This email confirms that your SMTP settings are working correctly.</p>
        <p>Configuration used:</p>
        <ul>
          <li>Host: ${config.host}</li>
          <li>Port: ${config.port}</li>
          <li>Username: ${config.username}</li>
          <li>From Email: ${config.fromEmail}</li>
          <li>From Name: ${config.fromName}</li>
          <li>SSL/TLS: ${config.sslEnabled ? 'Enabled' : 'Disabled'}</li>
        </ul>
      `
    });

    return {
      success: true,
      message: "SMTP test email sent successfully"
    };
  } catch (error: unknown) {
    console.error('SMTP test error:', error);
    if (error instanceof ApiError) throw error;
    if (error instanceof Error) {
      throw new ApiError(500, `SMTP test failed: ${error.message}`);
    }
    throw new ApiError(500, "SMTP test failed with unknown error");
  }
} 