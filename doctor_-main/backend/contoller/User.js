import User from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv"

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET; // Replace with env variable in production

// Register a new user
const register = async (req, res) => {
  try {
    const { email, name, gender, password, age, phonenumber, address, role, specialization } = req.body;

    console.log(req.body);

    // Basic validation
    if (!email || !name || !gender || !password || !age || !phonenumber || !address || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }
    if (role === "doctor" && !specialization) {
      return res.status(400).json({ error: "Specialization is required for doctors" });
    }
    if (role === "patient" && specialization) {
      return res.status(400).json({ error: "Patients should not have specialization" });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: "User already exists with this email" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      email,
      name,
      gender,
      password: hashedPassword,
      age,
      phonenumber,
      address,
      role,
      specialization: role === "doctor" ? specialization : undefined
    });

    await user.save();

    res.setHeader('Content-Type', 'application/json');
    res.status(201).json({ message: "User registered successfully", user: { email, name, role, specialization: user.specialization } });
  } catch (error) {
      console.error("Registration error:", error); // ✅ Required for debugging
    res.status(500).json({ error: "Registration failed" });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check fields
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate token with role
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialization: user.specialization
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
};

const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("-password"); // hide password
    res.status(200).json(doctors);
  } catch (error) {
    console.error("Failed to fetch doctors:", error);
    res.status(500).json({ error: "Failed to fetch doctors" });
  }
};

const getCurrentDoctor = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    if (user.role !== "doctor") {
      return res.status(403).json({ error: "Access denied. Not a doctor." });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching doctor details:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
};


export default {
  register,
  login,
  getDoctors,
  getCurrentDoctor
};
