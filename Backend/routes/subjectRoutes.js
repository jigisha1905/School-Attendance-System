const express = require("express");
const router = express.Router();

const { adminOnly } = require("../middleware/roleMiddleware");
const { createSubject } = require("../controllers/subjectController");
const { protect } = require("../middleware/authMiddleware");

router.post("/subject", protect, adminOnly, createSubject);


module.exports = router;
