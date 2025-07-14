// models/modelPayroll.ts
import mongoose from 'mongoose';

export interface DbEmployee {
  _id: any;
  employeeId: string;
  name: string;
  email: string;
  jobTitle: string;
  salary: number;
  benefits: number;
}

const payrollSchema = new mongoose.Schema({
  employeeId: { 
    type: String, 
    ref: 'User', 
    required: true 
  },
  month: { 
    type: Number, 
    required: true,
    min: 1,
    max: 12
  },
  year: { 
    type: Number, 
    required: true 
  },
  amount: { 
    type: Number, 
    required: true 
  },
  payDate: {
    type: Date,
    default: Date.now
  },
  status: { 
    type: String, 
    enum: ['pending', 'paid', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

// Ensure unique combination of employeeId, month, and year
payrollSchema.index({ employeeId: 1, month: 1, year: 1 }, { unique: true });

// Add these interfaces before the model export
export interface PayrollResponse {
  id: string;
  employeeId: string;
  month: number;
  year: number;
  amount: number;
  payDate: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePayrollData {
  employeeId: string;
  month: number;
  year: number;
  amount: number;
  status: string;
}

export interface UpdatePayrollData {
  status: string;
}

const Payroll = mongoose.models.Payroll || mongoose.model('Payroll', payrollSchema);
export default Payroll;