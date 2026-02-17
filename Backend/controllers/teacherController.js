const Attendance = require("../models/Attendance");
const Holiday = require("../models/Holiday");
const TeacherLeave = require("../models/TeacherLeave");
const Class = require("../models/Class");
const Subject = require("../models/Subject");
const { getAcademicYear } = require("../utils/academicYear");
const Student = require("../models/Student");
const User = require("../models/User");

/* ================= MARK ATTENDANCE ================= */
exports.markAttendance = async (req, res) => {
  try {
    const { classId, subjectId, date, students } = req.body;
    const academicYear = getAcademicYear();
    if (!classId || !subjectId || !date || !students || students.length === 0) {
      return res.status(400).json({
        message: "Class, subject, date and students are required",
      });
    }

    // 🚫 Block attendance on holiday
    const isHoliday = await Holiday.findOne({
      class: classId,
      date: new Date(date),
    });

    if (isHoliday) {
      return res.status(400).json({
        message: "Attendance cannot be marked on a holiday",
      });
    }

    // 🚫 Prevent duplicate attendance
    const alreadyMarked = await Attendance.findOne({
      subject: subjectId,
      class:classId,
      date: new Date(date),
      academicYear,
    });

    if (alreadyMarked) {
      return res.status(400).json({
        message: "Attendance already marked for this subject on this date",
      });
    }

    // ✅ Prepare attendance records (NO STUDENT FILTERING)
    const attendanceRecords = students.map((s) => ({
      student: s.studentId,
      class: classId,
      subject: subjectId,
      date: new Date(date),
      status: s.status,
      markedBy: req.user._id,
      academicYear,
    }));

    if (!attendanceRecords.length) {
      return res.status(400).json({
        message: "No attendance records to insert",
      });
    }

    await Attendance.insertMany(attendanceRecords, { ordered: false });

    res.status(201).json({
      message: "Attendance marked successfully",
      count: attendanceRecords.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
exports.getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("name email");
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ========== GET STUDENTS CLASS-WISE  ========== 
exports.getStudentsByClass = async (req, res) => {
  try {
    const { classId } = req.query;
    const academicYear = getAcademicYear();

    if (!classId) {
      return res.status(400).json({ message: "Class ID required" });
    }

    const students = await Student.find({
      class: classId,
      academicYear,
    }).populate("user", "name email");

    const formatted = students.map((s) => ({
      _id: s.user._id,
      name: s.user.name,
      email: s.user.email,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
*/

/* ================= EDIT ATTENDANCE ================= */
exports.editAttendance = async (req, res) => {
  try {
    const { attendanceId, status } = req.body;
    const academicYear = getAcademicYear();

    // 1. Validation
    if (!attendanceId || !status) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Find attendance
    const attendance = await Attendance.findById(attendanceId);

    if (!attendance) {
      return res.status(404).json({ message: "Attendance record not found" });
    }

    // 3. SAME DAY CHECK
    const today = new Date().toISOString().split("T")[0];
    const attendanceDate = attendance.date.toISOString().split("T")[0];

    if (today !== attendanceDate) {
      return res.status(403).json({
        message: "Attendance can only be edited on the same day",
      });
    }

    // 4. MarkedBy FIX (for old records)
    if (!attendance.markedBy) {
      attendance.markedBy = req.user._id;
    }

    // 5. Authorization
    if (attendance.markedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to edit this attendance",
      });
    }

    // 6. Update
    attendance.status = status;
    await attendance.save();

    res.json({ message: "Attendance updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= CLASS ANALYTICS ================= */
exports.getClassAnalytics = async (req, res) => {
  try {
    const classId = req.query.classId?.trim();
    const subjectId = req.query.subjectId?.trim();
    const { startDate, endDate } = req.query;
    const academicYear = getAcademicYear();

    if (!classId || !subjectId || !startDate || !endDate) {
      return res.status(400).json({
        message: "classId, subjectId, startDate and endDate are required",
      });
    }

    const mongoose = require("mongoose");
    if (
      !mongoose.Types.ObjectId.isValid(classId) ||
      !mongoose.Types.ObjectId.isValid(subjectId)
    ) {
      return res.status(400).json({ message: "Invalid classId or subjectId" });
    }

    const records = await Attendance.find({
      class: classId,
      subject: subjectId,
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
      academicYear,
    });

    let present = 0;
    let absent = 0;

    records.forEach((r) => {
      r.status === "present" ? present++ : absent++;
    });

    const total = present + absent;
    const percentage =
      total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    res.json({
      totalRecords: total,
      present,
      absent,
      percentage: `${percentage}%`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DAY-WISE ATTENDANCE ================= */
exports.getDayWiseAttendance = async (req, res) => {
  try {
    const { classId, subjectId, date } = req.query;
    const academicYear = getAcademicYear();

    // 1. Validation
    if (!classId || !subjectId || !date) {
      return res.status(400).json({
        message: "classId, subjectId and date are required",
      });
    }

    // 2. Find attendance by class + subject + date
    const records = await Attendance.find({
      class: classId,
      subject: subjectId,
      date: new Date(date),
      academicYear,
    })
      .populate("student", "name email")
      .populate("subject", "name");

    // 3. If no records found
    if (records.length === 0) {
      return res.json({
        date,
        totalStudents: 0,
        presentCount: 0,
        absentCount: 0,
        students: [],
      });
    }

    // 4. Format data for frontend
    const students = records.map((record) => ({
      attendanceId: record._id, // 🔥 VERY IMPORTANT for edit
      studentId: record.student._id,
      name: record.student.name,
      email: record.student.email,
      status: record.status,
      markedBy: record.markedBy,
    }));

    res.json({
      date,
      totalStudents: students.length,
      presentCount: students.filter((s) => s.status === "present").length,
      absentCount: students.filter((s) => s.status === "absent").length,
      students,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/* ================= MARK HOLIDAY ================= */
exports.markHoliday = async (req, res) => {
  try {
    const { classId, date, reason } = req.body;
    const academicYear = getAcademicYear();

    if (!classId || !date) {
      return res.status(400).json({
        message: "classId and date are required",
      });
    }

    const alreadyHoliday = await Holiday.findOne({
      class: classId,
      date: new Date(date),
      academicYear,
    });

    if (alreadyHoliday) {
      return res.status(400).json({ message: "Holiday already marked" });
    }

    await Holiday.create({
      class: classId,
      date: new Date(date),
      reason,
      markedBy: req.user._id,
    });

    res.json({ message: "Holiday marked successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= MARK TEACHER LEAVE ================= */
exports.markTeacherLeave = async (req, res) => {
  try {
    const { date, reason } = req.body;
    const academicYear = getAcademicYear();

    if (!date) {
      return res.status(400).json({ message: "date is required" });
    }

    const alreadyOnLeave = await TeacherLeave.findOne({
      teacher: req.user._id,
      date: new Date(date),
    });

    if (alreadyOnLeave) {
      return res.status(400).json({ message: "Leave already marked" });
    }

    await TeacherLeave.create({
      teacher: req.user._id,
      date: new Date(date),
      reason,
    });

    res.json({ message: "Leave marked successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/* ================= GET CLASS HOLIDAYS ================= */
exports.getClassHolidays = async (req, res) => {
  try {
    const { classId } = req.query;
    const academicYear = getAcademicYear();

    if (!classId) {
      return res.status(400).json({ message: "classId is required" });
    }

    const holidays = await Holiday.find({ class: classId })
      .populate("class", "name section")
      .populate("markedBy", "name email")
      .sort({ date: -1 });

    res.json(holidays);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/* ================= GET TEACHER LEAVES ================= */
exports.getTeacherLeaves = async (req, res) => {
  try {
    const academicYear = getAcademicYear();

    const leaves = await TeacherLeave.find({
      teacher: req.user._id,

    })

      .populate("teacher", "name email")
      .sort({ date: -1 });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/*const Student = require("../models/Student");

exports.getStudentsByClass = async (req, res) => {
  try {
    const { classId } = req.query;
    const academicYear = getAcademicYear();

    if (!classId) {
      return res.status(400).json({ message: "Class ID required" });
    }

    const students = await Student.find({
      class: classId,
      academicYear,
    }).populate("user", "name email");

    const formatted = students.map((s) => ({
      _id: s.user._id,
      name: s.user.name,
      email: s.user.email,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
*/