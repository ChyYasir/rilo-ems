import mongoose from "mongoose";

const smtpSettingsSchema = new mongoose.Schema({
  host: { type: String, required: true },
  port: { type: Number, required: true },
  username: { type: String, required: true },
  password: { type: String, required: true },
  fromEmail: { type: String, required: true },
  fromName: { type: String, required: true },
  sslEnabled: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export const SmtpSettings = mongoose.models.SmtpSettings || 
  mongoose.model('SmtpSettings', smtpSettingsSchema); 