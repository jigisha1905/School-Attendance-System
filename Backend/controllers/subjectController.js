/*const Subject = require("../models/Subject");

exports.createSubject = async (req, res) => {
  try {
    const { name, class: classId } = req.body;

    if (!name || !classId) {
      return res.status(400).json({
        message: "Subject name and class are required",
      });
    }

    const subject = await Subject.create({
      name,
      class: classId,
    });

    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
*/