const express = require("express");
const router = express.Router();

// GET /test
router.get("/", (req, res) => {
  res.json({ message: "API running" });
});

module.exports = router;
