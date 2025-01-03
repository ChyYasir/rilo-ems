import mongoose, { Schema, Document } from "mongoose";

export interface IDepartment extends Document {
  name: string;
  departmentId: string;
  numberOfTeams: number;
  numberOfEmployees: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITeam extends Document {
  name: string;
  teamId: string;
  departmentId: string;
  numberOfEmployees: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICompany extends Document {
  name: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxId: string;
  description?: string;
  totalDepartments: number;
  totalTeams: number;
  createdAt: Date;
  updatedAt: Date;
}

const departmentSchema = new Schema<IDepartment>(
  {
    name: { type: String, required: true },
    departmentId: { 
      type: String,
      required: true,
      unique: true
    },
    numberOfTeams: { type: Number, default: 0 },
    numberOfEmployees: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const teamSchema = new Schema<ITeam>(
  {
    name: { type: String, required: true },
    teamId: { 
      type: String,
      required: true,
      unique: true
    },
    departmentId: { type: String, required: true },
    numberOfEmployees: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const companySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    website: { type: String },
    taxId: { type: String, required: true },
    description: { type: String },
    totalDepartments: { type: Number, default: 0 },
    totalTeams: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Department = mongoose.models.Department || mongoose.model<IDepartment>("Department", departmentSchema);
export const Team = mongoose.models.Team || mongoose.model<ITeam>("Team", teamSchema);
export const Company = mongoose.models.Company || mongoose.model<ICompany>("Company", companySchema);

export default Company; 