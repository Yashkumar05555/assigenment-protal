const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  title: { type: String, required: true },
  description: String,
  dueAt: Date,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  attachments: [String]
}, { timestamps: true });

module.exports = mongoose.model("Assignment", assignmentSchema);
