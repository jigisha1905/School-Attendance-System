const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { teacherOnly } = require("../middleware/roleMiddleware");
const Class = require("../models/Class");
const Subject = require("../models/Subject");
const User = require("../models/User");
const {
  markAttendance,
  editAttendance,
  getClassAnalytics,
  getDayWiseAttendance,
  markHoliday,
  markTeacherLeave,
  getClassHolidays,
  getTeacherLeaves,
  getStudents,
} = require("../controllers/teacherController");

const router = express.Router();

// Dashboard
router.get("/dashboard", protect, teacherOnly, (req, res) => {
  res.json({
    message: "Welcome Teacher 👨‍🏫",
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
});
/* ================= GET CLASSES ================= */
router.get("/classes", protect, teacherOnly, async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= GET SUBJECTS ================= */
router.get("/subjects", protect, teacherOnly, async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= GET STUDENTS BY CLASS ================= 
router.get("/students", protect, teacherOnly, async (req, res) => {
  try {
    const { classId } = req.query;

    const students = await User.find({
      role: "student",
      class: classId,
    }).select("name email");

    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});*/
// Mark attendance (teacher only)
router.post(
  "/attendance/mark",
  protect,
  teacherOnly,
  markAttendance
);
/*router.get(
  "/students",
  protect,
  teacherOnly,
  getStudentsByClass
);*/
router.get("/students",protect,teacherOnly, getStudents);

router.put(
  "/attendance/edit",
  protect,
  teacherOnly,
  editAttendance
);

router.get(
  "/attendance/analytics",
  protect,
  teacherOnly,
  getClassAnalytics
);

router.get(
  "/attendance/day",
  protect,
  teacherOnly,
  getDayWiseAttendance
);

// Mark class holiday
router.post(
  "/attendance/holiday",
  protect,
  teacherOnly,
  markHoliday
);

// Mark teacher leave
router.post(
  "/attendance/leave",
  protect,
  teacherOnly,
  markTeacherLeave
);
// Get class holidays
router.get(
  "/attendance/holiday",
  protect,
  teacherOnly,
  getClassHolidays
);

// Get teacher leaves
router.get(
  "/attendance/leave",
  protect,
  teacherOnly,
  getTeacherLeaves
);

module.exports = router;
