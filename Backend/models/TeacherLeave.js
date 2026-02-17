const mongoose = require("mongoose");

const teacherLeaveSchema = new mongoose.Schema(
  {
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    reason: {
      type: String,
      default: "Leave",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TeacherLeave", teacherLeaveSchema);
