import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  teamId: {
    type: String,
    required: true,
    unique: true
  },
  departmentId: {
    type: String,
    required: true
  },
  employees: {
    type: Number,
    required: true
  }
}, { 
  timestamps: true 
});

export const Team = mongoose.models.Team || mongoose.model("Team", teamSchema); 