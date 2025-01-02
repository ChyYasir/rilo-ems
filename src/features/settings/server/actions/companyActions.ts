"use server";

import { connectToDB } from "@/lib/mongoose";
import { CompanyInfo } from "../models/companyInfo";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Document } from 'mongoose';

interface ICompanyInfo {
  name: string;
  email: string;
  faxNo: string;
  bin: string;
  tin: string;
}

interface CompanyDocument extends Document {
  name: string;
  email: string;
  faxNo: string;
  bin: string;
  tin: string;
}

const serializeCompany = (company: CompanyDocument | null): ICompanyInfo => ({
  name: company?.name || "RILO IT&SOFTWARE LTD",
  email: company?.email || "it@rilogroup.com",
  faxNo: company?.faxNo || "",
  bin: company?.bin || "",
  tin: company?.tin || ""
});

export async function getCompanyInfo(): Promise<ICompanyInfo> {
  try {
    await connectToDB();
    const session = await getServerSession(authOptions);

    if (!session) {
      throw new Error("Unauthorized");
    }

    let company = await CompanyInfo.findOne();
    
    if (!company) {
      company = await CompanyInfo.create({});
    }

    return serializeCompany(company);
  } catch (error) {
    console.error("Error in getCompanyInfo:", error);
    throw error;
  }
}

export async function updateCompanyInfo(data: Partial<ICompanyInfo>): Promise<ICompanyInfo> {
  try {
    await connectToDB();
    const session = await getServerSession(authOptions);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    if (session.user.role !== 'admin') {
      throw new Error("Unauthorized: Only admins can update company information");
    }

    let company = await CompanyInfo.findOne();
    
    if (!company) {
      company = await CompanyInfo.create({});
    }

    // Only update allowed fields
    if (data.faxNo !== undefined) company.faxNo = data.faxNo;
    if (data.bin !== undefined) company.bin = data.bin;
    if (data.tin !== undefined) company.tin = data.tin;

    await company.save();
    return serializeCompany(company);
  } catch (error) {
    console.error("Error in updateCompanyInfo:", error);
    throw error;
  }
} 