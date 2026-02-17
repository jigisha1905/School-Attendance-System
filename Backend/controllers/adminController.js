const Class = require("../models/Class");

// Create class & section
exports.createClass = async (req, res) => {
  try {
    const { name, section } = req.body;

    const newClass = await Class.create({ name, section });

    res.status(201).json({
      message: "Class created successfully",
      newClass,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all classes
exports.getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete class
exports.deleteClass = async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const User = require("../models/User");
const bcrypt = require("bcryptjs");

/* CREATE USER (Teacher / Student)
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!["teacher", "student"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};*/
const Student = require("../models/Student");
const { getAcademicYear } = require("../utils/academicYear");

/* CREATE USER (Teacher / Student)
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role, classId } = req.body;

    if (!["teacher", "student"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    if (role === "student" && !classId) {
      return res.status(400).json({
        message: "Class is required for student",
      });
    }
    if (role === "teacher" && !classId) {
    return res.status(400).json({
    message: "Class is required for teacher",
    });
  }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      classes: role === "teacher" ? [classId] : [],
    });

    // ✅ Create Student Record
    if (role === "student") {
      await Student.create({
        user: user._id,
        class: classId,
        academicYear: getAcademicYear(),
      });
    }

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};*/
// CREATE USER (Teacher / Student)
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role, classId } = req.body;

    if (!["teacher", "student"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    if (role === "student" && !classId) {
      return res.status(400).json({
        message: "Class is required for student",
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    if (role === "student") {
      await Student.create({
        user: user._id,
        class: classId,
        academicYear: getAcademicYear(),
      });
    }

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL USERS (Teacher / Student)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } }).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE USER
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).select("-password");

    res.json({
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
/* ================= ADD STUDENT TO CLASS ================= */
exports.addStudentToClass = async (req, res) => {
  try {
    const { user, class: classId } = req.body;
    const academicYear = getAcademicYear();

    if (!user || !classId) {
      return res.status(400).json({
        message: "User ID and Class ID are required",
      });
    }

    // prevent duplicate mapping
    const alreadyExists = await Student.findOne({
      user,
      class:classId,
      academicYear,
    });

    if (alreadyExists) {
      return res.status(400).json({
        message: "Student already assigned for this academic year",
      });
    }

    const student = await Student.create({
      user,
      class: classId,
      academicYear,
    });

    res.status(201).json({
      message: "Student mapped to class successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Attendance = require("../models/Attendance");

// DAILY REPORT
exports.getDailyReport = async (req, res) => {
  try {
    const { date } = req.query;

    const report = await Attendance.find({
      date: new Date(date),
    })
      .populate("student", "name email")
      .populate("class", "name")
      .populate("subject", "name")
      .populate("markedBy", "name");

    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// MONTHLY REPORT
exports.getMonthlyReport = async (req, res) => {
  try {
    const { month, year } = req.query;

    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const report = await Attendance.find({
      date: { $gte: start, $lt: end },
    })
      .populate("student", "name")
      .populate("class", "name")
      .populate("subject", "name")
      .populate("markedBy", "name");

    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// YEARLY REPORT
exports.getYearlyReport = async (req, res) => {
  try {
    const { year } = req.query;

    const start = new Date(year, 0, 1);
    const end = new Date(Number(year) + 1, 0, 1);

    const report = await Attendance.find({
      date: { $gte: start, $lt: end },
    })
      .populate("student", "name")
      .populate("class", "name")
      .populate("subject", "name")
      .populate("markedBy", "name");

    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// EXPORT ATTENDANCE TO EXCEL
const ExcelJS = require("exceljs");

exports.exportAttendanceExcel = async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate("student", "name")
      .populate("class", "name")
      .populate("subject", "name")
      .populate("markedBy", "name");

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Attendance");

    sheet.columns = [
      { header: "Student", key: "student" },
      { header: "Class", key: "class" },
      { header: "Subject", key: "subject" },
      { header: "Status", key: "status" },
      { header: "Marked By", key: "markedBy" },
      { header: "Date", key: "date" },
    ];

    records.forEach(a => {
      sheet.addRow({
        student: a.student?.name,
        class: a.class?.name,
        subject: a.subject?.name,
        status: a.status,
        markedBy: a.markedBy?.name,
        date: a.date.toDateString(),
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=attendance.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const PDFDocument = require("pdfkit");
const AttendanceModel = require("../models/Attendance");

// EXPORT ATTENDANCE TO PDF
exports.exportAttendancePDF = async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate("student", "name")
      .populate("class", "name")
      .populate("subject", "name")
      .populate("markedBy", "name");

    const doc = new PDFDocument({ margin: 30 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=attendance.pdf"
    );

    doc.pipe(res);

    doc.fontSize(18).text("Attendance Report", { align: "center" });
    doc.moveDown();

    records.forEach(a => {
      doc
        .fontSize(10)
        .text(
          `Student: ${a.student?.name} | Class: ${a.class?.name} | Subject: ${a.subject?.name} | Status: ${a.status} | By: ${a.markedBy?.name} | Date: ${a.date.toDateString()}`
        );
      doc.moveDown(0.5);
    });

    doc.end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const Subject = require("../models/Subject");

/* Create subject
exports.createSubject = async (req, res) => {
  try {
    const { name, classId ,teacherId} = req.body;

    if (!name || !classId) {
      return res
        .status(400)
        .json({ message: "Subject name and classId are required" });
    }

    const subject = await Subject.create({
      name,
      class: classId,
      teacher:teacherId,
    });

    res.status(201).json({
      message: "Subject created successfully",
      subject,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};*/
exports.createSubject = async (req, res) => {
  try {
    const { name, classId } = req.body;

    if (!name || !classId) {
      return res
        .status(400)
        .json({ message: "Subject name and classId are required" });
    }

    const subject = await Subject.create({
      name,
      class: classId,
    });

    res.status(201).json({
      message: "Subject created successfully",
      subject,
    });
  } catch (error) {
    console.error(error); 
    res.status(500).json({ message: error.message });
  }
};

// VIEW all subjects
exports.getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find()
      .populate("class", "name section");

    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// UPDATE subject
exports.updateSubject = async (req, res) => {
  try {
    const { name, classId } = req.body;

    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      {
        name,
        class: classId,
      },
      { new: true }
    ).populate("class", "name section");

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.json({
      message: "Subject updated successfully",
      subject,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// DELETE subject
exports.deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.json({ message: "Subject deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
