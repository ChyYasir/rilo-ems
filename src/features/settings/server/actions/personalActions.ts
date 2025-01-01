'use server'

import { getServerSession } from "next-auth";
import { authConfig } from "@/features/auth/config/auth.config";
import connectDB from '@/lib/db';
import { User } from '../models/personalInfo';
import { revalidatePath } from 'next/cache';

interface UpdatePersonalInfoParams {
  name?: string;
  phone?: string;
  address?: string;
  department?: string;
  position?: string;
  joinDate?: Date;
  role?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
}

// Helper function to serialize MongoDB document
function serializeUser(user: any) {
  return {
    _id: user._id.toString(),
    name: user.name || '',
    email: user.email,
    phone: user.phone || '',
    address: user.address || '',
    department: user.department || '',
    position: user.position || '',
    joinDate: user.joinDate ? user.joinDate.toISOString() : '',
    role: user.role,
    emergencyContact: {
      name: user.emergencyContact?.name || '',
      relationship: user.emergencyContact?.relationship || '',
      phone: user.emergencyContact?.phone || '',
    },
    createdAt: user.createdAt ? user.createdAt.toISOString() : '',
    updatedAt: user.updatedAt ? user.updatedAt.toISOString() : '',
  };
}

export async function getUserInfo() {
  try {
    const session = await getServerSession(authConfig);
    console.log(session);
    if (!session?.user?.email) {
      throw new Error('Not authenticated');
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email })
      .select('-password')
      .lean();

    if (!user) {
      const newUser = await User.create({
        email: session.user.email,
        name: session.user.name || '',
        role: session.user.role,
        emergencyContact: {
          name: '',
          relationship: '',
          phone: '',
        }
      });
      return serializeUser(newUser);
    }

    return serializeUser({
      ...user,
      email: session.user.email,
      name: user.name || session.user.name || '',
      role: session.user.role || user.role,
    });
  } catch (error) {
    console.error('Get user info error:', error);
    throw error;
  }
}

export async function updatePersonalInfo(data: UpdatePersonalInfoParams) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user?.email) {
      throw new Error('Not authenticated');
    }

    await connectDB();
    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      { 
        ...data,
        email: session.user.email,
        role: session.user.role || 'employee',
        updatedAt: new Date()
      },
      { 
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    ).select('-password')
      .lean();

    if (!user) {
      throw new Error('User not found');
    }

    revalidatePath('/dashboard/settings/profile');
    return serializeUser({
      ...user,
      email: session.user.email,
      role: session.user.role || user.role,
    });
  } catch (error) {
    console.error('Update personal info error:', error);
    throw error;
  }
} 