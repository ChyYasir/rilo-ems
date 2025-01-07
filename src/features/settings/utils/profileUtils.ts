import { PlainUser, UserResponse } from "../types/profile";

export function convertToPlainObject(user: PlainUser): UserResponse {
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
    gender: user.gender || '',
    bloodGroup: user.bloodGroup || '',
    image: user.image || '',
    role: user.role,
    jobTitle: user.jobTitle,
    department: user.department || '',
    team: user.team || undefined,
    joiningDate: user.joiningDate ? user.joiningDate.toISOString().split('T')[0] : '',
    baseSalary: Number(user.baseSalary || 0),
    benefits: Number(user.benefits || 0),
    totalSalary: Number(user.totalSalary || 0),
    currency: user.currency || 'BDT',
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