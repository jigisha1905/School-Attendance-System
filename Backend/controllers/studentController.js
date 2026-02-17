const Attendance = require("../models/Attendance");


/* 👨‍🎓 1️⃣ View own attendance (full list)
exports.getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      student: req.user._id,
    })
      .populate("class", "name section")
      .populate("subject", "name")
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
*/
// 👨‍🎓 1️⃣ View own attendance + overall percentage
exports.getMyAttendance = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const records = await Attendance.find({
      student: req.user._id,
    })
      .populate("class", "name section")
      .populate("subject", "name")
      .sort({ date: -1 });

    let present = 0;
    let absent = 0;

    records.forEach((r) => {
      if (r.status === "present") present++;
      else if (r.status === "absent") absent++;
    });

    const total = present + absent;
    const percentage =
      total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    res.json({
      attendance: records,
      percentage,
    });
  } catch (error) {
    console.error("❌ Attendance Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// 📅 2️⃣ Monthly attendance summary (overall)
exports.getMonthlyAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({
        message: "month and year are required",
      });
    }

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const records = await Attendance.find({
      student: req.user._id,
      date: { $gte: startDate, $lte: endDate },
    });

    let present = 0;
    let absent = 0;

    records.forEach((r) => {
      if (r.status === "present") present++;
      else if (r.status === "absent") absent++;
    });

    const total = present + absent;
    const percentage =
      total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    res.json({
      month,
      year,
      totalDays: total,
      presentDays: present,
      absentDays: absent,
      percentage: `${percentage}%`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



/*📘 3️⃣ Subject-wise attendance (MONTHLY + SUBJECT-WISE)
exports.getSubjectWiseAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;

    let dateFilter = {};

    if (month && year) {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);

      dateFilter = { $gte: startDate, $lte: endDate };
    }

    const records = await Attendance.find({
      student: req.user._id,
      ...(month && year && { date: dateFilter }),
    }).populate("subject", "name");

    const summary = {};

    records.forEach((r) => {
      const subjectName = r.subject?.name || "Unknown";

      if (!summary[subjectName]) {
        summary[subjectName] = { present: 0, total: 0 };
      }

      summary[subjectName].total++;
      if (r.status === "present") {
        summary[subjectName].present++;
      }
    });

    const result = Object.keys(summary).map((subject) => {
      const { present, total } = summary[subject];
      return {
        subject,
        present,
        total,
        percentage:
          total === 0 ? "0%" : ((present / total) * 100).toFixed(2) + "%",
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; 📘 Subject-wise attendance
exports.getSubjectWiseAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({
      student: req.user._id,
    }).populate("subject", "name");

    const summary = {};

    records.forEach((r) => {
      if (!r.subject) return;

      const subjectName = r.subject.name;

      if (!summary[subjectName]) {
        summary[subjectName] = { present: 0, total: 0 };
      }

      summary[subjectName].total++;
      if (r.status === "present") summary[subjectName].present++;
    });

    const result = Object.keys(summary).map((subject) => {
      const { present, total } = summary[subject];
      return {
        subject,
        present,
        total,
        percentage: ((present / total) * 100).toFixed(2) + "%",
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};*/
// 📘 Subject-wise attendance (Student)
exports.getSubjectWiseAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({
      student: req.user._id,
    }).populate("subject", "name");

    const summary = {};

    records.forEach((r) => {
      if (!r.subject) return;

      const subjectName = r.subject.name;

      if (!summary[subjectName]) {
        summary[subjectName] = { present: 0, total: 0 };
      }

      summary[subjectName].total++;
      if (r.status === "present") summary[subjectName].present++;
    });

    const result = Object.keys(summary).map((subject) => {
      const { present, total } = summary[subject];

      return {
        subject,
        present,
        total,
        percentage:
          total === 0 ? "0%" : ((present / total) * 100).toFixed(2) + "%",
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📊 Overall attendance percentage
exports.getAttendancePercentage = async (req, res) => {
  try {
    const records = await Attendance.find({
      student: req.user._id,
    });

    let present = 0;
    let absent = 0;

    records.forEach((r) => {
      if (r.status === "present") present++;
      else if (r.status === "absent") absent++;
    });

    const total = present + absent;
    const percentage =
      total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    res.json({
      totalClasses: total,
      present,
      absent,
      attendancePercentage: `${percentage}%`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// 📆 4️⃣ Yearly attendance summary (overall)
exports.getYearlyAttendance = async (req, res) => {
  try {
    const { year } = req.query;

    if (!year) {
      return res.status(400).json({
        message: "year is required",
      });
    }

    const startDate = new Date(year, 0, 1);   // Jan 1
    const endDate = new Date(year, 11, 31);  // Dec 31

    const records = await Attendance.find({
      student: req.user._id,
      date: { $gte: startDate, $lte: endDate },
    });

    if (records.length === 0) {
      return res.json({
        year,
        marked: false,
        message: "Attendance not marked for this year",
      });
    }

    let present = 0;
    let absent = 0;

    records.forEach((r) => {
      if (r.status === "present") present++;
      else if (r.status === "absent") absent++;
    });

    const total = present + absent;
    const percentage =
      total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    res.json({
      year,
      marked: true,
      totalClasses: total,
      present,
      absent,
      percentage: `${percentage}%`,
      lowAttendance: percentage < 75,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
