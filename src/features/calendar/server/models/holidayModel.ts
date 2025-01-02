import mongoose from "mongoose";

const holidaySchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true }, // Date in YYYY-MM-DD format
  occasion: { type: String, required: true },
});

// Use existing model if already defined, otherwise define a new one
const Holiday = mongoose.models.Holiday || mongoose.model("Holiday", holidaySchema);

export default Holiday;
