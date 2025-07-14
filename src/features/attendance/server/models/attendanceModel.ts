import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  inTime: { 
    type: Date, 
    default: null 
  },
  outTime: { 
    type: Date, 
    default: null 
  },
  checkIn: {
    type: Boolean,
    default: false
  },
  checkOut: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const Attendance = mongoose.models.attendance_arafat || mongoose.model("attendance_arafat", attendanceSchema);

export default Attendance;