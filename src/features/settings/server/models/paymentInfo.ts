import mongoose, { Schema, Document } from 'mongoose';

export interface IPayment extends Document {
  bankName: string;
  accountNo: string;
  branch: string;
  tin: string;
  userId: string;
}

const PaymentSchema = new Schema({
  bankName: { 
    type: String, 
    required: true
  },
  accountNo: { 
    type: String, 
    required: true,
    unique: true
  },
  branch: { 
    type: String,
    required: true
  },
  tin: { 
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: String,
    required: true,
    unique: true,
    ref: 'User'
  }
});

export const Payment = mongoose.models.Payment || mongoose.model<IPayment>('Payment', PaymentSchema); 