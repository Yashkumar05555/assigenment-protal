const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { checkRole } = require("../middleware/roles");
const Class = require("../models/Class");
const User = require("../models/User");

// GET all classes (optional filter by teacher or student)
router.get("/", protect, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === "teacher") query.teacherId = req.user._id;
    if (req.user.role === "student") query.members = req.user._id;

    const classes = await Class.find(query).populate("teacherId", "name email");
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create class (teacher/admin)
router.post("/", protect, checkRole("teacher","admin"), async (req, res) => {
  try {
    const { title, code, description } = req.body;
    const cls = await Class.create({ title, code, description, teacherId: req.user._id });
    res.status(201).json(cls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add student to class (teacher/admin)
router.post("/:id/enroll", protect, checkRole("teacher","admin"), async (req,res)=>{
  try {
    const cls = await Class.findById(req.params.id);
    if(!cls) return res.status(404).json({message:"Class not found"});
    const { studentId } = req.body;
    if(!cls.members.includes(studentId)) cls.members.push(studentId);
    await cls.save();
    res.json(cls);
  } catch(err) {
    res.status(500).json({message:err.message});
  }
});

module.exports = router;
