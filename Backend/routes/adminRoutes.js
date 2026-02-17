const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const {
  createClass,
  getAllClasses,
  deleteClass,
  createUser,
  deleteUser,
  updateUser,
  getUsers,
  getDailyReport,
  getMonthlyReport,
  getYearlyReport,
  addStudentToClass
} = require("../controllers/adminController");

const {
  dailyReport,
  monthlyReport,
  yearlyReport,
} = require("../controllers/adminController");

const { exportAttendanceExcel } = require("../controllers/adminController");

const { exportAttendancePDF } = require("../controllers/adminController");

const {
  createSubject,
  getSubjects,
  updateSubject,
  deleteSubject,
} = require("../controllers/adminController");

const router = express.Router();

// CLASS MANAGEMENT
router.post("/classes", protect, adminOnly, createClass);
router.get("/classes", protect, adminOnly, getAllClasses);
router.delete("/classes/:id", protect, adminOnly, deleteClass);

// User management
router.post("/users", protect, adminOnly, createUser);
router.get("/users", protect, adminOnly, getUsers);
router.put("/users/:id", protect, adminOnly, updateUser);
router.delete("/users/:id", protect, adminOnly, deleteUser);

// Attendance reports
router.get("/reports/daily", protect, adminOnly, getDailyReport);
router.get("/reports/monthly", protect, adminOnly, getMonthlyReport);
router.get("/reports/yearly", protect, adminOnly, getYearlyReport);

//Temporary-for browser
router.get(
  "/export/excel",
  protect,
  adminOnly,
  exportAttendanceExcel
);

router.get(
  "/export/pdf",
  protect,
  adminOnly,
  exportAttendancePDF
);

// SUBJECT ROUTES
router.post("/subject", protect, adminOnly, createSubject);
router.get("/subjects", protect, adminOnly, getSubjects);
router.put("/subject/:id", protect, adminOnly, updateSubject);
router.delete("/subject/:id", protect, adminOnly, deleteSubject);
router.post(
  "/students",
  protect,
  adminOnly,
  addStudentToClass
);
module.exports = router;
