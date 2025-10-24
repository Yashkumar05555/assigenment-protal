const express = require("express");
const router = express.Router();
const multer = require("multer");
const { protect } = require("../middleware/auth");
const { checkRole } = require("../middleware/roles");
const Assignment = require("../models/Assignment");

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  },
});
const upload = multer({ storage });

// GET assignments for a class
router.get("/class/:classId", protect, async (req, res) => {
  try {
    const assignments = await Assignment.find({ classId: req.params.classId });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create assignment (teacher)
router.post("/", protect, checkRole("teacher"), upload.array("attachments"), async (req, res) => {
  try {
    const { classId, title, description, dueAt } = req.body;
    const attachments = req.files.map(f => f.path);
    const assignment = await Assignment.create({ classId, title, description, dueAt, createdBy: req.user._id, attachments });
    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
