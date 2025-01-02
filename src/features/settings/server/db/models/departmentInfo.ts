import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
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

export const Department = mongoose.models.Department || mongoose.model("Department", departmentSchema); 