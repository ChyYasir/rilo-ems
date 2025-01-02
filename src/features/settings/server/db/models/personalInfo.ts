import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  role: string;
  phone?: string;
  address?: string;
  department?: string;
  position?: string;
  joinDate?: Date;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, default: 'employee' },
  phone: String,
  address: String,
  department: String,
  position: String,
  joinDate: Date,
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String,
  },
}, {
  timestamps: true,
});

export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema); 