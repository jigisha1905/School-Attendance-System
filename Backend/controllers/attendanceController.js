/*const Attendance = require("../models/Attendance");
exports.markAttendance = async (req, res) => {
  try {
    const { student, class: classId, date, status } = req.body;

    if (!student || !classId) {
      return res.status(400).json({ message: "Student and class are required" });
    }

    const attendance = await Attendance.create({
      student,
      class: classId,
      date,
      status,
    });

    res.json({ message: "Attendance marked successfully", attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

*/
