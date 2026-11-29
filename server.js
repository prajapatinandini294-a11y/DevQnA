
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config({
  path: __dirname + "/.env"
});

const connectDB = require("../db");

const authRoutes = require("../routes/authRoutes");
const userRoutes = require("../routes/userRoutes");
const questionRoutes = require("../routes/questionRoutes");
const voteRoutes = require("../routes/voteRoutes");
const moderatorRoutes = require("../routes/moderatorRoutes");

const app = express();

// Middleware
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to DevQnA Backend API!"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "Backend is running"
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/votes", voteRoutes);
app.use("/api/moderator", moderatorRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("DevQnA Backend Started");
      console.log(`Port: ${PORT}`);
      console.log(`URL: http://localhost:${PORT}`);
      console.log("--------------------------------");
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
