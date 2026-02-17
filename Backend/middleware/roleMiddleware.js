// Admin only
const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }

  next();
};

// Teacher only
const teacherOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role !== "teacher") {
    return res.status(403).json({ message: "Teacher access only" });
  }

  next();
};

// Student only
const studentOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role !== "student") {
    return res.status(403).json({ message: "Student access only" });
  }

  next();
};

// Teacher OR Admin
const teacherOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role === "teacher" || req.user.role === "admin") {
    return next();
  }

  return res
    .status(403)
    .json({ message: "Teacher or Admin access only" });
};

module.exports = {
  adminOnly,
  teacherOnly,
  studentOnly,
  teacherOrAdmin,
};
