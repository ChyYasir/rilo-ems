import { Schema, model, models } from 'mongoose';

const CompanySchema = new Schema({
  name: {
    type: String,
    default: "RILO IT&SOFTWARE LTD",
    immutable: true
  },
  email: {
    type: String,
    default: "it@rilogroup.com",
    immutable: true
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
});

export const CompanyInfo = models.CompanyInfo || model('CompanyInfo', CompanySchema); 