const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");
const validator = require("validator");
const User = require("../models/User");

const router = express.Router();

// Rate limiting for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per window per IP
  message: {
    success: false,
    msg: "Too many authentication attempts, please try again later",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Middleware to authenticate token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      msg: "Access token required",
    });
  }

  jwt.verify(
    token,
    process.env.JWT_SECRET || "fallback_secret",
    (err, user) => {
      if (err) {
        return res.status(403).json({
          success: false,
          msg: "Invalid or expired token",
        });
      }
      req.user = user;
      next();
    }
  );
};

// Generate verification token
const generateToken = () => {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
};

// Input validation for signup
const validateSignup = (req, res, next) => {
  const { name, email, password } = req.body;
console.log("inside ->",name,email,password)
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      msg: "Name, email, and password are required",
    });
  }

  console.log(email);
  console.log(validator.isEmail(email));

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      msg: "Please enter a valid email",
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      msg: "Password must be at least 6 characters long",
    });
  }

  next();
};

// ROUTES

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Auth routes are working!" });
});

// Get all users (for debugging - remove in production)
router.get("/users", async (req, res) => {
  try {
    const users = await User.find(
      {},
      { password: 0, verificationToken: 0, resetPasswordToken: 0 }
    );
    res.json({ users, count: users.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SIGNUP
router.post("/signup", validateSignup, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    

    console.log("Signup attempt:", { name, email });

    // Check if user already exists
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        msg: "User already exists with this email",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Generate verification token
    const verificationToken = generateToken();

    // Create new user
    const newUser = new User({
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashedPassword,
      verificationToken,
      isVerified: true, // Set to true for now, change to false when email verification is ready
    });

    await newUser.save();
    console.log("User created:", email);

// Send welcome email
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  try {
    console.log(process.env.EMAIL_USER);
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome to GuideMate 🎉",
      text: `Hi ${name},

Welcome to GuideMate! 🎊 We're excited to have you on board. 

Here are your signup details:
---------------------------------
Name: ${name}
Email: ${email}
---------------------------------

With GuideMate, you can explore features designed to make your journey easier and more enjoyable. 

👉 Next Step: Log in to your account and start exploring today!
${process.env.FRONTEND_URL}/login

If you have any questions or need help, feel free to reply to this email. Our support team is always here for you. 

Once again, welcome to the GuideMate family! 🚀

Best regards,  
The GuideMate Team
`,
    });
  } catch (emailError) {
    console.log("Email sending failed:", emailError.message);
  }
}


    res.status(201).json({
      success: true,
      msg: "Account created successfully!",
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({
      success: false,
      msg: "Server error during signup",
    });
  }
});

// LOGIN
router.post("/login", authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        msg: "Email and password are required",
      });
    }

    console.log("=== LOGIN ATTEMPT ===");
    console.log("Email:", email);

    // Find user
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(400).json({
        success: false,
        msg: "Invalid credentials", // Don't reveal if email exists
      });
    }

    // Check if account is locked
    if (user.isLocked) {
      return res.status(423).json({
        success: false,
        msg: "Account temporarily locked due to too many failed attempts",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match result:", isMatch);

    if (!isMatch) {
      // Increment login attempts
      user.loginAttempts += 1;

      // Lock account after 5 failed attempts
      if (user.loginAttempts >= 5) {
        user.lockUntil = Date.now() + 30 * 60 * 1000; // Lock for 30 minutes
        console.log("Account locked due to too many attempts");
      }

      await user.save();

      return res.status(400).json({
        success: false,
        msg: "Invalid credentials",
      });
    }

    // Reset login attempts on successful login
    user.loginAttempts = 0;
    user.lockUntil = null;
    user.lastLogin = new Date();
    await user.save();

    console.log("✅ Login successful");

    // Create JWT token
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET || "fallback_secret",
      { expiresIn: "24h" }
    );

    // Set secure cookie and send response
    res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      })
      .json({
        success: true,
        msg: "Login successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          isVerified: user.isVerified,
        },
        token: token,
      });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      success: false,
      msg: "Server error during login",
    });
  }
});

// FORGOT PASSWORD
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        msg: "Please provide a valid email",
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      // Don't reveal if email exists
      return res.json({
        success: true,
        msg: "If an account with that email exists, we've sent a password reset link",
      });
    }

    // Generate reset token
    const resetToken = generateToken();
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    console.log("Password reset requested for:", email);

    res.json({
      success: true,
      msg: "If an account with that email exists, we've sent a password reset link",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
});

// LOGOUT
router.post("/logout", (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    res.json({
      success: true,
      msg: "Logged out successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "Server error during logout",
    });
  }
});

// GET CURRENT USER
router.get("/me", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "-password -verificationToken -resetPasswordToken"
    );
    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
});

module.exports = router;
