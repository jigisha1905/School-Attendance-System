const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    class: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["present", "absent"],
      required: true,
    },
    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // teacher
      required: true,
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },
    // ✅ NEW FIELD
  academicYear: {
    type: String,
    required: true, // example: "2024-2025"
  },
  },
  { timestamps: true }
);
// 🚫 Prevent duplicate attendance for same class+subject+date+year
attendanceSchema.index(
  { student: 1, subject: 1, date: 1 ,academicYear:1},
  { unique: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);
