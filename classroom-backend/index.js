const express = require("express");
const cors = require("cors");
const connectDb = require("./config/db");
const testRoute = require("./routes/test");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const classRoutes = require("./routes/classes");
const assignmentRoutes = require("./routes/assignments");
const submissionRoutes = require("./routes/submissions");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Connect MongoDB
connectDb();

// Routes
// app.use("/", testRoute);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/submissions", submissionRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));



// const express = require("express");
// const connectDb = require("./config/db");
// const authRoutes = require("./routes/auth");
// const classRoutes = require("./routes/classes");
// const assignmentRoutes = require("./routes/assignments");
// const submissionRoutes = require("./routes/submissions");
// const path = require("path");

// const app = express();
// connectDb();

// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use("/api/auth", authRoutes);
// app.use("/api/classes", classRoutes);
// app.use("/api/assignments", assignmentRoutes);
// app.use("/api/submissions", submissionRoutes);

// const PORT = 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
