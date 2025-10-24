const express = require("express");
const router = express.Router();
const multer = require("multer");
const { protect } = require("../middleware/auth");
const { checkRole } = require("../middleware/roles");
const Submission = require("../models/Submission");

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

// POST submit assignment (student)
router.post("/", protect, checkRole("student"), upload.array("files"), async (req,res)=>{
  try {
    const { assignmentId, link } = req.body;
    const files = req.files.map(f=>f.path);
    const submission = await Submission.create({
      assignmentId,
      studentId: req.user._id,
      linkOrFiles: link ? [link, ...files] : files
    });
    res.status(201).json(submission);
  } catch(err) {
    res.status(500).json({message:err.message});
  }
});

// GET all submissions for teacher (assignment)
router.get("/assignment/:assignmentId", protect, checkRole("teacher"), async (req,res)=>{
  try{
    const subs = await Submission.find({assignmentId:req.params.assignmentId}).populate("studentId","name email");
    res.json(subs);
  }catch(err){
    res.status(500).json({message:err.message});
  }
});

// PATCH grade submission (teacher)
router.patch("/:id/grade", protect, checkRole("teacher"), async (req,res)=>{
  try{
    const { grade, feedback } = req.body;
    const submission = await Submission.findById(req.params.id);
    if(!submission) return res.status(404).json({message:"Submission not found"});
    submission.grade = grade;
    submission.feedback = feedback;
    submission.status = "graded";
    await submission.save();
    res.json(submission);
  }catch(err){
    res.status(500).json({message:err.message});
  }
});

module.exports = router;
