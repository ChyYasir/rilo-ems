"use server";

import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import connectDB from "@/lib/db";
import { Company, Department, Team, ICompany, IDepartment, ITeam } from "@/models/modelCompany";
import { ApiError } from "@/lib/exceptions/api-error";
import User from "@/models/modelUser";
import mongoose from "mongoose";

// Helper function to serialize Mongoose document
function serializeDocument<T>(doc: T): T {
  if (!doc) return doc;
  return JSON.parse(JSON.stringify(doc));
}

// Helper function to update company counts
async function updateCompanyCounts() {
  const totalDepartments = await Department.countDocuments();
  const totalTeams = await Team.countDocuments();
  await Company.findOneAndUpdate(
    {},
    { $set: { totalDepartments, totalTeams } },
    { upsert: true }
  );
}

// Helper function to update employee counts
async function updateEmployeeCounts() {
  // Update team employee counts
  const teams = await Team.find();
  for (const team of teams) {
    const employeeCount = await User.countDocuments({ team: team.name });
    await Team.findByIdAndUpdate(team._id, { numberOfEmployees: employeeCount });
  }

  // Update department employee counts
  const departments = await Department.find();
  for (const department of departments) {
    const employeeCount = await User.countDocuments({ department: department.name });
    await Department.findByIdAndUpdate(department._id, { numberOfEmployees: employeeCount });
  }
}

// Company Actions
export async function updateCompanyInfo(data: Partial<ICompany>) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    const company = await Company.findOneAndUpdate(
      {},
      { $set: data },
      { new: true, upsert: true }
    );

    return {
      success: true,
      message: "Company information updated successfully",
      data: serializeDocument(company)
    };
  } catch (error) {
    console.error('Update company info error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update company information");
  }
}

export async function getCompanyInfo() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    const company = await Company.findOne();
    return {
      success: true,
      data: serializeDocument(company)
    };
  } catch (error) {
    console.error('Get company info error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch company information");
  }
}

// Department Actions
export async function addDepartment(data: { name: string }) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    // Check if department name already exists
    const existingDepartment = await Department.findOne({ name: data.name });
    if (existingDepartment) {
      throw new ApiError(400, "Department with this name already exists");
    }

    // Generate department ID
    const deptPrefix = data.name.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const baseId = `DEP-${deptPrefix}`;
    const count = await Department.countDocuments({
      departmentId: new RegExp(`^${baseId}`)
    });
    const departmentId = count === 0 ? baseId : `${baseId}-${count}`;

    // Create new department with generated ID
    const department = new Department({
      name: data.name,
      departmentId: departmentId,
      numberOfTeams: 0,
      numberOfEmployees: 0
    });

    try {
      const savedDepartment = await department.save();
      console.log('Saved department:', savedDepartment);

      // Update company counts
      await updateCompanyCounts();

      return {
        success: true,
        message: "Department added successfully",
        data: serializeDocument(savedDepartment)
      };
    } catch (saveError) {
      console.error('Department save error:', saveError);
      if (saveError instanceof mongoose.Error.ValidationError) {
        throw new ApiError(400, `Validation error: ${saveError.message}`);
      }
      throw saveError;
    }
  } catch (error) {
    console.error('Add department error:', error);
    if (error instanceof ApiError) throw error;
    if (error instanceof mongoose.Error.ValidationError) {
      throw new ApiError(400, "Invalid department data: " + error.message);
    }
    throw new ApiError(500, "Failed to add department");
  }
}

export async function updateDepartment(departmentId: string, data: Partial<IDepartment>) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    const department = await Department.findByIdAndUpdate(
      departmentId,
      { $set: data },
      { new: true }
    );

    if (!department) {
      throw new ApiError(404, "Department not found");
    }

    // Update company counts after department update
    await updateCompanyCounts();

    return {
      success: true,
      message: "Department updated successfully",
      data: serializeDocument(department)
    };
  } catch (error) {
    console.error('Update department error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update department");
  }
}

export async function deleteDepartment(departmentId: string) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    const department = await Department.findById(departmentId);
    if (!department) {
      throw new ApiError(404, "Department not found");
    }

    // Check if there are any teams in this department
    const teamsCount = await Team.countDocuments({ departmentId: department.departmentId });
    if (teamsCount > 0) {
      throw new ApiError(400, "Cannot delete department with existing teams");
    }

    await department.deleteOne();

    // Update company counts
    await updateCompanyCounts();

    return {
      success: true,
      message: "Department deleted successfully"
    };
  } catch (error) {
    console.error('Delete department error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to delete department");
  }
}

export async function getDepartments() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    const departments = await Department.find().sort({ createdAt: -1 });
    console.log('Raw departments:', departments);
    const serializedDepartments = serializeDocument(departments);
    console.log('Serialized departments:', serializedDepartments);
    return {
      success: true,
      data: serializedDepartments
    };
  } catch (error) {
    console.error('Get departments error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch departments");
  }
}

// Team Actions
export async function addTeam(data: { name: string; departmentId: string }) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    // Check if department exists
    const department = await Department.findOne({ departmentId: data.departmentId });
    if (!department) {
      throw new ApiError(404, "Department not found");
    }

    // Check if team name already exists
    const existingTeam = await Team.findOne({ name: data.name });
    if (existingTeam) {
      throw new ApiError(400, "Team with this name already exists");
    }

    // Generate team ID
    const teamPrefix = data.name.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const baseId = `TEAM-${teamPrefix}`;
    const count = await Team.countDocuments({
      teamId: new RegExp(`^${baseId}`)
    });
    const teamId = count === 0 ? baseId : `${baseId}-${count}`;

    // Create new team with generated ID
    const team = new Team({
      name: data.name,
      teamId: teamId,
      departmentId: data.departmentId,
      numberOfEmployees: 0
    });

    try {
      const savedTeam = await team.save();
      console.log('Saved team:', savedTeam);

      // Update department number of teams
      await Department.findOneAndUpdate(
        { departmentId: data.departmentId },
        { $inc: { numberOfTeams: 1 } }
      );

      // Update company counts and employee counts
      await Promise.all([
        updateCompanyCounts(),
        updateEmployeeCounts()
      ]);

      return {
        success: true,
        message: "Team added successfully",
        data: serializeDocument(savedTeam)
      };
    } catch (saveError) {
      console.error('Team save error:', saveError);
      if (saveError instanceof mongoose.Error.ValidationError) {
        throw new ApiError(400, `Validation error: ${saveError.message}`);
      }
      throw saveError;
    }
  } catch (error) {
    console.error('Add team error:', error);
    if (error instanceof ApiError) throw error;
    if (error instanceof mongoose.Error.ValidationError) {
      throw new ApiError(400, "Invalid team data: " + error.message);
    }
    throw new ApiError(500, "Failed to add team");
  }
}

export async function updateTeam(teamId: string, data: Partial<ITeam>) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    // If department is being changed, update the old department's team count
    const oldTeam = await Team.findById(teamId);
    if (oldTeam && data.departmentId && oldTeam.departmentId !== data.departmentId) {
      // Decrease count in old department
      await Department.findOneAndUpdate(
        { departmentId: oldTeam.departmentId },
        { $inc: { numberOfTeams: -1 } }
      );
      // Increase count in new department
      await Department.findOneAndUpdate(
        { departmentId: data.departmentId },
        { $inc: { numberOfTeams: 1 } }
      );
    }

    const team = await Team.findByIdAndUpdate(
      teamId,
      { $set: data },
      { new: true }
    );

    if (!team) {
      throw new ApiError(404, "Team not found");
    }

    // Update company counts and employee counts
    await Promise.all([
      updateCompanyCounts(),
      updateEmployeeCounts()
    ]);

    return {
      success: true,
      message: "Team updated successfully",
      data: serializeDocument(team)
    };
  } catch (error) {
    console.error('Update team error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update team");
  }
}

export async function deleteTeam(teamId: string) {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    const team = await Team.findById(teamId);
    if (!team) {
      throw new ApiError(404, "Team not found");
    }

    // Check if there are any employees in this team
    const employeesCount = await User.countDocuments({ team: team.name });
    if (employeesCount > 0) {
      throw new ApiError(400, "Cannot delete team with existing employees");
    }

    // Update department number of teams
    await Department.findOneAndUpdate(
      { departmentId: team.departmentId },
      { $inc: { numberOfTeams: -1 } }
    );

    await team.deleteOne();

    // Update company counts and employee counts
    await Promise.all([
      updateCompanyCounts(),
      updateEmployeeCounts()
    ]);

    return {
      success: true,
      message: "Team deleted successfully"
    };
  } catch (error) {
    console.error('Delete team error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to delete team");
  }
}

export async function getTeams() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session) {
      throw new ApiError(401, "Unauthorized");
    }

    const teams = await Team.find().sort({ createdAt: -1 });
    console.log('Raw teams:', teams);
    const serializedTeams = serializeDocument(teams);
    console.log('Serialized teams:', serializedTeams);
    return {
      success: true,
      data: serializedTeams
    };
  } catch (error) {
    console.error('Get teams error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch teams");
  }
}

// Add this function to update counts when needed
export async function updateCounts() {
  try {
    await connectDB();
    const session = await getServerSession(authConfig);

    if (!session || !["admin", "hr"].includes(session.user.role)) {
      throw new ApiError(401, "Unauthorized");
    }

    await Promise.all([
      updateCompanyCounts(),
      updateEmployeeCounts()
    ]);

    return {
      success: true,
      message: "Counts updated successfully"
    };
  } catch (error) {
    console.error('Update counts error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update counts");
  }
} 