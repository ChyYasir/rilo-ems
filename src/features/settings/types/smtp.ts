import { Document } from "mongoose";

export interface SmtpConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  fromEmail: string;
  fromName: string;
  sslEnabled: boolean;
}

export interface SmtpSettingsDocument extends Document, SmtpConfig {
  createdAt: Date;
  updatedAt: Date;
}

export interface SmtpSettingsResponse {
  success: boolean;
  message?: string;
  data?: SmtpSettingsDocument;
}

export interface SmtpTestResponse {
  success: boolean;
  message: string;
}

export interface SmtpSettingsState {
  settings: SmtpConfig | null;
  loading: boolean;
  error?: string;
  testLoading?: boolean;
  testError?: string;
} 