const mongoose = require("mongoose");

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // e.g. "10"
    },
    section: {
      type: String,
      required: true, // e.g. "A"
    },
    /*teachers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],*/
  },
  { timestamps: true }
);

module.exports = mongoose.model("Class", classSchema);
