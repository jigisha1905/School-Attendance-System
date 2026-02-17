/*const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { teacherOrAdmin } = require("../middleware/roleMiddleware");
const {
  markAttendance,
} = require("../controllers/teacherController");

const router = express.Router();

// Mark attendance
router.post("/mark", protect, teacherOrAdmin, markAttendance);

module.exports = router;
*/