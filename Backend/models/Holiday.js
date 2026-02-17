const mongoose = require("mongoose");

const holidaySchema = new mongoose.Schema(
  {
    class: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    reason: {
      type: String,
      default: "Holiday",
    },
    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // teacher
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Holiday", holidaySchema);
