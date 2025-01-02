"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from '@/lib/db';
import { Team } from '../db/models/teamInfo';
import { revalidatePath } from 'next/cache';
import { Document, Types } from 'mongoose';

export interface Team {
  id: string;
  name: string;
  teamId: string;
  departmentId: string;
  employees: number;
}

type TeamInput = Omit<Team, 'id'>;

type MongooseTeam = Document & {
  _id: Types.ObjectId;
  name: string;
  teamId: string;
  departmentId: string;
  employees: number;
}

function serializeTeam(team: MongooseTeam | any): Team {
  return {
    id: team._id.toString(),
    name: team.name,
    teamId: team.teamId,
    departmentId: team.departmentId,
    employees: team.employees,
  };
}

export async function getTeams(): Promise<Team[]> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new Error("Unauthorized");
    }

    const teams = await Team.find().select('-__v').lean();
    return teams.map(serializeTeam);
  } catch (error) {
    console.error("Error in getTeams:", error);
    throw error;
  }
}

export async function addTeam(data: TeamInput): Promise<Team> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    const allowedRoles = ['admin', 'hr'];
    if (!allowedRoles.includes(session.user.role)) {
      throw new Error("Unauthorized: Only admins and HR can manage teams");
    }

    const team = await Team.create(data);
    revalidatePath('/dashboard/settings/team');
    return serializeTeam(team);
  } catch (error) {
    console.error("Error in addTeam:", error);
    if (error instanceof Error && 'code' in error && error.code === 11000) {
      throw new Error("Team ID already exists");
    }
    throw error;
  }
}

export async function updateTeam(teamId: string, data: Partial<TeamInput>): Promise<Team> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    const allowedRoles = ['admin', 'hr'];
    if (!allowedRoles.includes(session.user.role)) {
      throw new Error("Unauthorized: Only admins and HR can manage teams");
    }

    const team = await Team.findOneAndUpdate(
      { teamId },
      { $set: data },
      { new: true }
    ).select('-__v').lean();

    if (!team) {
      throw new Error("Team not found");
    }

    revalidatePath('/dashboard/settings/team');
    return serializeTeam(team);
  } catch (error) {
    console.error("Error in updateTeam:", error);
    throw error;
  }
}

export async function deleteTeam(teamId: string): Promise<Team> {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session?.user?.role) {
      throw new Error("Unauthorized");
    }

    const allowedRoles = ['admin', 'hr'];
    if (!allowedRoles.includes(session.user.role)) {
      throw new Error("Unauthorized: Only admins and HR can manage teams");
    }

    const team = await Team.findOneAndDelete({ teamId }).lean();
    if (!team) {
      throw new Error("Team not found");
    }

    revalidatePath('/dashboard/settings/team');
    return serializeTeam(team);
  } catch (error) {
    console.error("Error in deleteTeam:", error);
    throw error;
  }
} 