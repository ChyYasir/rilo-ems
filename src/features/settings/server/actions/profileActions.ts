"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import User, { Gender, BloodGroup, Team, EmployeeStatus, UserRole, Currency } from "@/models/modelUser";
import { ApiError } from "@/lib/exceptions/api-error";
import mongoose from "mongoose";

interface PersonalInfo {
  name: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: BloodGroup;
}

interface EmployeeInfo {
  jobTitle: string;
  department: string;
  team: Team;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
}

interface PaymentInfo {
  bankDetails: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin: string;
}

type UserResponse = {
  _id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: BloodGroup;
  image?: string;
  role: UserRole;
  jobTitle: string;
  department: string;
  team?: Team;
  joiningDate: string;
  baseSalary: number;
  benefits: number;
  totalSalary: number;
  currency: Currency;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
  bankDetails?: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

type PlainUser = {
  _id: mongoose.Types.ObjectId;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  emergencyContact?: string;
  presentAddress?: string;
  permanentAddress?: string;
  dateOfBirth?: Date;
  gender: Gender;
  bloodGroup: BloodGroup;
  image?: string;
  role: UserRole;
  jobTitle: string;
  department?: string;
  team?: Team;
  joiningDate: Date;
  baseSalary: number;
  benefits: number;
  totalSalary: number;
  currency: Currency;
  employeeStatus: EmployeeStatus;
  reportingManagerId?: string;
  bankDetails?: {
    bankName?: string;
    branchName?: string;
    accountNumber?: string;
  };
  tin?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

function convertToPlainObject(user: PlainUser): UserResponse {
  // First convert all dates to ISO strings and ensure all fields are plain values
  const plainObject = {
    _id: user._id.toString(),
    employeeId: user.employeeId,
    name: user.name,
    email: user.email,
    phone: user.phone,
    emergencyContact: user.emergencyContact || '',
    presentAddress: user.presentAddress || '',
    permanentAddress: user.permanentAddress || '',
    dateOfBirth: user.dateOfBirth ? user.dateOfBirth.toISOString().split('T')[0] : '',
    gender: user.gender,
    bloodGroup: user.bloodGroup,
    image: user.image || '',
    role: user.role,
    jobTitle: user.jobTitle,
    department: user.department || '',
    team: user.team,
    joiningDate: user.joiningDate ? user.joiningDate.toISOString().split('T')[0] : '',
    baseSalary: Number(user.baseSalary),
    benefits: Number(user.benefits),
    totalSalary: Number(user.totalSalary),
    currency: user.currency,
    employeeStatus: user.employeeStatus,
    reportingManagerId: user.reportingManagerId || '',
    bankDetails: user.bankDetails ? {
      bankName: user.bankDetails.bankName || '',
      branchName: user.bankDetails.branchName || '',
      accountNumber: user.bankDetails.accountNumber || '',
    } : undefined,
    tin: user.tin || '',
    isActive: Boolean(user.isActive),
    createdAt: user.createdAt ? user.createdAt.toISOString() : '',
    updatedAt: user.updatedAt ? user.updatedAt.toISOString() : '',
  };

  // Ensure we're returning a plain object by using JSON parse/stringify
  return JSON.parse(JSON.stringify(plainObject));
}

function validatePersonalInfo(data: unknown): data is PersonalInfo {
  console.log('Raw data received in validation:', JSON.stringify(data, null, 2));
  
  if (!data || typeof data !== 'object') {
    console.error('Data is not an object');
    return false;
  }

  const d = data as Record<string, unknown>;
  try {
    // Check if all required fields exist
    const requiredFields = ['name', 'phone', 'emergencyContact', 'presentAddress', 'permanentAddress', 'dateOfBirth', 'gender', 'bloodGroup'];
    const missingFields = requiredFields.filter(field => !(field in d));
    
    if (missingFields.length > 0) {
      console.error('Missing required fields:', missingFields);
      return false;
    }

    // Validate date format (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (typeof d.dateOfBirth !== 'string' || !dateRegex.test(d.dateOfBirth)) {
      console.error('Invalid date format:', d.dateOfBirth);
      return false;
    }

    // Log each validation check with actual values
    const validations = {
      name: {
        value: d.name,
        type: typeof d.name,
        valid: typeof d.name === 'string' && d.name.length > 0,
      },
      phone: {
        value: d.phone,
        type: typeof d.phone,
        valid: typeof d.phone === 'string' && d.phone.length > 0,
      },
      emergencyContact: {
        value: d.emergencyContact,
        type: typeof d.emergencyContact,
        valid: typeof d.emergencyContact === 'string',
      },
      presentAddress: {
        value: d.presentAddress,
        type: typeof d.presentAddress,
        valid: typeof d.presentAddress === 'string',
      },
      permanentAddress: {
        value: d.permanentAddress,
        type: typeof d.permanentAddress,
        valid: typeof d.permanentAddress === 'string',
      },
      dateOfBirth: {
        value: d.dateOfBirth,
        type: typeof d.dateOfBirth,
        format: dateRegex.test(d.dateOfBirth as string),
        valid: typeof d.dateOfBirth === 'string' && dateRegex.test(d.dateOfBirth as string),
      },
      gender: {
        value: d.gender,
        type: typeof d.gender,
        validValues: ['Male', 'Female', 'Other'],
        valid: typeof d.gender === 'string' && ['Male', 'Female', 'Other'].includes(d.gender as string),
      },
      bloodGroup: {
        value: d.bloodGroup,
        type: typeof d.bloodGroup,
        validValues: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        valid: typeof d.bloodGroup === 'string' && ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].includes(d.bloodGroup as string),
      }
    };

    console.log('Detailed validation results:', JSON.stringify(validations, null, 2));

    const failedValidations = Object.entries(validations)
      .filter(([, v]) => !v.valid)
      .map(([k, v]) => ({ field: k, ...v }));

    if (failedValidations.length > 0) {
      console.error('Failed validations:', JSON.stringify(failedValidations, null, 2));
      return false;
    }

    return true;
  } catch (error) {
    console.error('Validation error:', error);
    return false;
  }
}

function validateEmployeeInfo(data: unknown): data is EmployeeInfo {
  console.log('Raw employee data received:', JSON.stringify(data, null, 2));
  
  if (!data || typeof data !== 'object') {
    console.error('Data is not an object');
    return false;
  }

  const d = data as Record<string, unknown>;
  try {
    // Check if all required fields exist
    const requiredFields = ['jobTitle', 'department', 'team', 'employeeStatus', 'reportingManagerId'];
    const missingFields = requiredFields.filter(field => !(field in d));
    
    if (missingFields.length > 0) {
      console.error('Missing required fields:', missingFields);
      return false;
    }

    // Log each validation check with actual values
    const validations = {
      jobTitle: {
        value: d.jobTitle,
        type: typeof d.jobTitle,
        valid: typeof d.jobTitle === 'string' && d.jobTitle.length > 0,
      },
      department: {
        value: d.department,
        type: typeof d.department,
        valid: typeof d.department === 'string' && d.department.length > 0,
      },
      team: {
        value: d.team,
        type: typeof d.team,
        validValues: ['Frontend', 'Backend', 'DevOps', 'Design', 'Product', 'Management'],
        valid: typeof d.team === 'string' && ['Frontend', 'Backend', 'DevOps', 'Design', 'Product', 'Management'].includes(d.team as string),
      },
      employeeStatus: {
        value: d.employeeStatus,
        type: typeof d.employeeStatus,
        validValues: ['Full-Time', 'Part-Time'],
        valid: typeof d.employeeStatus === 'string' && ['Full-Time', 'Part-Time'].includes(d.employeeStatus as string),
      },
      reportingManagerId: {
        value: d.reportingManagerId,
        type: typeof d.reportingManagerId,
        valid: typeof d.reportingManagerId === 'string',
      },
    };

    console.log('Detailed validation results:', JSON.stringify(validations, null, 2));

    const failedValidations = Object.entries(validations)
      .filter(([, v]) => !v.valid)
      .map(([k, v]) => ({ field: k, ...v }));

    if (failedValidations.length > 0) {
      console.error('Failed validations:', JSON.stringify(failedValidations, null, 2));
      return false;
    }

    return true;
  } catch (error) {
    console.error('Validation error:', error);
    return false;
  }
}

function validatePaymentInfo(data: unknown): data is PaymentInfo {
  const d = data as PaymentInfo;
  return (
    d.bankDetails &&
    typeof d.bankDetails.bankName === 'string' &&
    typeof d.bankDetails.branchName === 'string' &&
    typeof d.bankDetails.accountNumber === 'string' &&
    typeof d.tin === 'string'
  );
}

export async function updatePersonalInfo(data: PersonalInfo) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    console.log('Attempting to validate personal info data:', JSON.stringify(data, null, 2));
    if (!validatePersonalInfo(data)) {
      console.error('Invalid personal info data. Validation failed. See above logs for details.');
      throw new ApiError(400, "Invalid personal information data. Check server logs for details.");
    }

    console.log('Finding user with email:', session.user.email);
    
    // Only update personal information fields
    const updateData = {
      name: data.name,
      phone: data.phone,
      emergencyContact: data.emergencyContact,
      presentAddress: data.presentAddress,
      permanentAddress: data.permanentAddress,
      dateOfBirth: new Date(data.dateOfBirth),
      gender: data.gender,
      bloodGroup: data.bloodGroup,
    };

    console.log('Updating with data:', JSON.stringify(updateData, null, 2));

    try {
      // Use findOneAndUpdate instead of save to avoid validation issues
      const updatedUser = await User.findOneAndUpdate(
        { email: session.user.email },
        { $set: updateData },
        { 
          new: true, // Return the updated document
          runValidators: true, // Run schema validators
          lean: true, // Return a plain JavaScript object instead of a Mongoose document
        }
      ) as PlainUser | null;

      if (!updatedUser) {
        throw new ApiError(404, "User not found");
      }

      console.log('User updated successfully:', JSON.stringify(updatedUser, null, 2));
      
      // Convert the plain object to our response format
      const responseData = convertToPlainObject(updatedUser);
      const response = {
        success: true,
        message: "Personal information updated successfully",
        data: responseData
      };

      // Ensure we're returning a plain object
      return JSON.parse(JSON.stringify(response));
    } catch (updateError) {
      console.error('Error updating user:', updateError);
      if (updateError instanceof mongoose.Error.ValidationError) {
        const validationErrors = Object.values(updateError.errors).map(err => err.message);
        throw new ApiError(400, "Validation failed", validationErrors);
      }
      throw updateError;
    }
  } catch (error) {
    console.error('Update personal info error:', error);
    if (error instanceof mongoose.Error.ValidationError) {
      console.error('Mongoose validation error:', error.errors);
      const validationErrors = Object.values(error.errors).map(err => err.message);
      throw new ApiError(400, "Validation failed", validationErrors);
    }
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update personal information");
  }
}

export async function updateEmployeeInfo(data: EmployeeInfo) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    console.log('Attempting to validate employee info data:', JSON.stringify(data, null, 2));
    if (!validateEmployeeInfo(data)) {
      console.error('Invalid employee info data. Validation failed. See above logs for details.');
      throw new ApiError(400, "Invalid employee information data. Check server logs for details.");
    }

    // Only HR can update employee information
    if (session.user.role !== "hr") {
      throw new ApiError(403, "Only HR can update employee information");
    }

    console.log('Finding user with email:', session.user.email);
    
    // Only update employee information fields
    const updateData = {
      jobTitle: data.jobTitle,
      department: data.department,
      team: data.team,
      employeeStatus: data.employeeStatus,
      reportingManagerId: data.reportingManagerId,
    };

    console.log('Updating with data:', JSON.stringify(updateData, null, 2));

    try {
      const updatedUser = await User.findOneAndUpdate(
        { email: session.user.email },
        { $set: updateData },
        { 
          new: true,
          runValidators: true,
          lean: true,
        }
      ) as PlainUser | null;

      if (!updatedUser) {
        throw new ApiError(404, "User not found");
      }

      console.log('User updated successfully:', JSON.stringify(updatedUser, null, 2));
      
      const responseData = convertToPlainObject(updatedUser);
      const response = {
        success: true,
        message: "Employee information updated successfully",
        data: responseData
      };

      return JSON.parse(JSON.stringify(response));
    } catch (updateError) {
      console.error('Error updating user:', updateError);
      if (updateError instanceof mongoose.Error.ValidationError) {
        const validationErrors = Object.values(updateError.errors).map(err => err.message);
        throw new ApiError(400, "Validation failed", validationErrors);
      }
      throw updateError;
    }
  } catch (error) {
    console.error('Update employee info error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update employee information");
  }
}

export async function updatePaymentInfo(data: PaymentInfo) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    if (!validatePaymentInfo(data)) {
      throw new ApiError(400, "Invalid payment information data");
    }

    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      { 
        $set: {
          bankDetails: data.bankDetails,
          tin: data.tin
        }
      },
      { 
        new: true,
        runValidators: true,
        lean: true,
      }
    ) as PlainUser | null;

    if (!updatedUser) {
      throw new ApiError(404, "User not found");
    }

    const responseData = convertToPlainObject(updatedUser);
    const response = {
      success: true,
      message: "Payment information updated successfully",
      data: responseData
    };

    return JSON.parse(JSON.stringify(response));
  } catch (error) {
    console.error('Update payment info error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update payment information");
  }
}

export async function getUserProfile() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    const user = await User.findOne(
      { email: session.user.email },
      {},
      { lean: true }
    ) as PlainUser | null;

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const responseData = convertToPlainObject(user);
    const response = {
      success: true,
      data: responseData
    };

    return JSON.parse(JSON.stringify(response));
  } catch (error) {
    console.error('Get user profile error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch user profile");
  }
} 