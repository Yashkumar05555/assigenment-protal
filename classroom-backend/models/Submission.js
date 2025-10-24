const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment" },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  linkOrFiles: [String],
  status: { type: String, enum: ["submitted","graded"], default: "submitted" },
  grade: Number,
  feedback: String,
}, { timestamps: true });

module.exports = mongoose.model("Submission", submissionSchema);
