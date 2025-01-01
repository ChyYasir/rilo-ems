'use server'

import { auth } from '@/lib/auth';
import { hash, compare } from 'bcryptjs';
import connectDB from '@/lib/db';
<<<<<<< HEAD
import { User } from '../models/User';
=======
import { User } from '../models/securityInfo';
>>>>>>> dev
import { revalidatePath } from 'next/cache';

interface ChangePasswordParams {
  currentPassword: string;
  newPassword: string;
}

export async function changePassword({ currentPassword, newPassword }: ChangePasswordParams) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      throw new Error('Not authenticated');
    }

    // Connect to database
    await connectDB();

    // Get user from database
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      throw new Error('User not found');
    }

    // Verify current password
    const isValid = await compare(currentPassword, user.password);
    if (!isValid) {
      throw new Error('Current password is incorrect');
    }

    // Hash new password
    const hashedPassword = await hash(newPassword, 12);

    // Update password in database
    await User.findByIdAndUpdate(user._id, {
      password: hashedPassword,
      updatedAt: new Date()
    });

    revalidatePath('/dashboard/settings/security');
    return { success: true };
  } catch (error) {
    console.error('Password change error:', error);
    throw error;
  }
} 