'use server'

import { getServerSession } from "next-auth";
import { authConfig } from "@/features/auth/config/auth.config";
import connectDB from '@/lib/db';
import { Payment } from '../models/paymentInfo';
import { revalidatePath } from 'next/cache';

interface PaymentData {
  bankName: string;
  accountNo: string;
  branch: string;
  tin: string;
}

function serializePayment(payment: any) {
  return {
    bankName: payment.bankName || '',
    accountNo: payment.accountNo || '',
    branch: payment.branch || '',
    tin: payment.tin || '',
  };
}

export async function getPaymentInfo() {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user?.email) {
      throw new Error('You must be logged in to view payment information');
    }

    await connectDB();
    const payment = await Payment.findOne({ userId: session.user.email }).lean();
    
    if (!payment) {
      return {
        bankName: '',
        accountNo: '',
        branch: '',
        tin: '',
      };
    }

    return serializePayment(payment);
  } catch (error) {
    console.error('Get payment info error:', error);
    throw error;
  }
}

export async function updatePaymentInfo(data: PaymentData) {
  try {
    const session = await getServerSession(authConfig);
    if (!session?.user?.email) {
      throw new Error('You must be logged in to update payment information');
    }

    await connectDB();
    const payment = await Payment.findOneAndUpdate(
      { userId: session.user.email },
      { ...data },
      { new: true, upsert: true }
    ).lean();

    if (!payment) {
      throw new Error('Failed to update payment information');
    }

    revalidatePath('/dashboard/settings/payment');
    return serializePayment(payment);
  } catch (error) {
    console.error('Update payment info error:', error);
    if (error instanceof Error && 'code' in error && error.code === 11000) {
      throw new Error('Account number or TIN already exists');
    }
    throw error;
  }
} 