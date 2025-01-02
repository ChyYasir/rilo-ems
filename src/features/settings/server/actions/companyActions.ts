"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from '@/lib/db';
import { Company } from '../db/models/companyInfo';
import { revalidatePath } from 'next/cache';

interface ICompanyInfo {
  name: string;
  email: string;
  faxNo: string;
  bin: string;
  tin: string;
}

function serializeCompany(company: Partial<ICompanyInfo>): ICompanyInfo {
  return {
    name: company.name || "RILO IT&SOFTWARE LTD",
    email: company.email || "it@rilogroup.com",
    faxNo: company.faxNo || "",
    bin: company.bin || "",
    tin: company.tin || ""
  };
}

export async function getCompanyInfo() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new Error("Unauthorized");
    }

    const company = await Company.findOne().select('-__v').lean();

    if (!company) {
      const newCompany = await Company.create({
        name: "RILO IT&SOFTWARE LTD",
        email: "it@rilogroup.com"
      });
      return serializeCompany(newCompany);
    }

    return serializeCompany(company);
  } catch (error) {
    console.error("Error in getCompanyInfo:", error);
    throw error;
  }
}

export async function updateCompanyInfo(data: Partial<ICompanyInfo>) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    if (session?.role === 'admin' || session?.role === 'hr') {
      throw new Error("Unauthorized: Only admins and HR can update company information");
    }

    const company = await Company.findOneAndUpdate(
      {},
      { $set: data },
      { 
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
        runValidators: true
      }
    ).select('-__v').lean();

    if (!company) {
      throw new Error("Failed to update company information");
    }

    revalidatePath('/dashboard/settings/company');
    return serializeCompany(company);
  } catch (error) {
    console.error("Error in updateCompanyInfo:", error);
    throw error;
  }
} 