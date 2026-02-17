const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { studentOnly } = require("../middleware/roleMiddleware");
const { getMyAttendance } = require("../controllers/studentController");
const {
  getMonthlyAttendance,
} = require("../controllers/studentController");

const{getSubjectWiseAttendance}=require("../controllers/studentController");
const {
  getAttendancePercentage,
  getYearlyAttendance
} = require("../controllers/studentController");

const router = express.Router();

// Student – view own attendance
router.get("/attendance", protect, studentOnly, getMyAttendance);
// Monthly attendance summary
router.get(
  "/attendance/monthly",
  protect,
  studentOnly,
  getMonthlyAttendance
);

// Subject-wise attendance
router.get(
  "/attendance/subject-wise",
  protect,
  studentOnly,
  getSubjectWiseAttendance
);
// Attendance percentage
router.get(
  "/attendance/percentage",
  protect,
  studentOnly,
  getAttendancePercentage
);
router.get(
  "/attendance/yearly",
  protect,
  studentOnly,
  getYearlyAttendance
)
module.exports = router;
