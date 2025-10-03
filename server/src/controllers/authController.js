import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";
import validator from "validator";

export const register = async (req, res) => {
  try {
    // Check if database is connected
    if (mongoose.connection.readyState !== 1) {
      // For development without database, create a mock user
      const { username, email, password } = req.body;
      if (!username || !email || !password)
        return res.status(400).json({ message: "All fields are required" });
      if (!validator.isEmail(email))
        return res.status(400).json({ message: "Invalid email format" });
      if (password.length < 8)
        return res
          .status(400)
          .json({ message: "Password must be at least 8 characters" });

      // Create a mock user response
      const mockUser = {
        _id: "mock_user_id_" + Date.now(),
        username,
        email,
        role: "admin",
      };

      const token = jwt.sign(
        { userId: mockUser._id, role: mockUser.role },
        process.env.JWT_SECRET || "dev-secret-key",
        { expiresIn: "7d" }
      );

      return res.status(201).json({
        message: "User created successfully (development mode - no database)",
        token,
        user: {
          id: mockUser._id,
          username: mockUser.username,
          email: mockUser.email,
          role: mockUser.role,
        },
      });
    }

    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ message: "All fields are required" });
    if (!validator.isEmail(email))
      return res.status(400).json({ message: "Invalid email format" });
    if (password.length < 8)
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: "admin",
    });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error during registration" });
  }
};

export const login = async (req, res) => {
  try {
    // Check if database is connected
    if (mongoose.connection.readyState !== 1) {
      // For development without database, accept any valid email/password
      const { email, password } = req.body;
      if (!email || !password)
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      if (!validator.isEmail(email))
        return res.status(400).json({ message: "Invalid email format" });
      if (password.length < 8)
        return res.status(401).json({ message: "Invalid credentials" });

      // Create a mock user response
      const mockUser = {
        _id: "mock_user_id_" + Date.now(),
        username: email.split("@")[0],
        email,
        role: "admin",
      };

      const token = jwt.sign(
        { userId: mockUser._id, role: mockUser.role },
        process.env.JWT_SECRET || "dev-secret-key",
        { expiresIn: "7d" }
      );

      return res.json({
        message: "Login successful (development mode - no database)",
        token,
        user: {
          id: mockUser._id,
          username: mockUser.username,
          email: mockUser.email,
          role: mockUser.role,
        },
      });
    }

    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    if (!validator.isEmail(email))
      return res.status(400).json({ message: "Invalid email format" });

    const user = await User.findOne({ email, isActive: true });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};

export const getProfile = async (req, res) => {
  try {
    res.json({
      user: {
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    console.error("Profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
