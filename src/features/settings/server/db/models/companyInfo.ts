import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    default: "RILO IT&SOFTWARE LTD",
    required: true
  },
  email: {
    type: String,
    default: "it@rilogroup.com",
    required: true
  },
  faxNo: {
    type: String,
    default: ""
  },
  bin: {
    type: String,
    default: ""
  },
  tin: {
    type: String,
    default: ""
  }
}, { 
  timestamps: true
});

export const Company = mongoose.models.Company || mongoose.model("Company", companySchema); 