// ...existing code...
const User = require("../models/User");

// Register user
const registerUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Save user with plain password (note: insecure)
    const newUser = new User({ username, password });
    await newUser.save();

    const userResponse = { id: newUser._id, username: newUser.username };
    res.status(201).json({ message: "User registered successfully", user: userResponse });
  } catch (err) {
    res.status(500).json({ message: "Error registering user", error: err.message });
  }
};

// Login user
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Plaintext comparison (note: insecure)
    if (password !== user.password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const userResponse = { id: user._id, username: user.username };
    res.json({
      message: "Login successful",
      user: userResponse,
    });
  } catch (err) {
    res.status(500).json({ message: "Error logging in", error: err.message });
  }
};

module.exports = { registerUser, loginUser };
// ...existing code...