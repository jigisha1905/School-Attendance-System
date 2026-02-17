const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["admin", "teacher", "student"],
    required: true
  },
  resetToken: {
  type: String
},
resetTokenExpiry: {
  type: Date
}

  /*classes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
    }
  ],*/
});

module.exports = mongoose.model("User", userSchema);
