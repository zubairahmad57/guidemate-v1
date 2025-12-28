const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const app = express();

// CORS configuration - MUST BE FIRST (before other middleware)
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL || "http://localhost:3000",
      "http://localhost:5173", // Vite default port
      "http://127.0.0.1:3000",
      "http://127.0.0.1:5173",
      "http://localhost:5174", // Alternative Vite port
      "http://127.0.0.1:5174",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "Accept",
      "Origin",
    ],
    optionsSuccessStatus: 200, // For older browsers
  })
);

// Security middleware (after CORS)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// Body parsing middleware (BEFORE MongoDB sanitization)
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));



// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/guidemate")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Backend running securely...",
    timestamp: new Date().toISOString(),
  });
});

// Add debugging middleware before auth routes
app.use("/api/auth", (req, res, next) => {
  console.log("🔍 Auth route hit:", req.method, req.url);
  console.log("📦 Request body:", req.body);
  console.log("📋 Content-Type:", req.headers["content-type"]);
  next();
});

// Import and use auth routes
try {
  app.use("/api/auth", authRoutes);
  console.log("Auth routes loaded successfully");
} catch (error) {
  console.error("Error loading auth routes:", error.message);
}

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    msg: "Something went wrong!",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    msg: "Route not found",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(
    `CORS enabled for origins: http://localhost:3000, http://localhost:5173`
  );
});
