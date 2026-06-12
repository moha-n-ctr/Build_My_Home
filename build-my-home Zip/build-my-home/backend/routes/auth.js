const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register Customer
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User already exists" });

    const user = new User({ email, password, role: 'customer' });
    await user.save();
    res.status(201).json({ message: "User created" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Register Company
router.post('/company-register', async (req, res) => {
  try {
    const { email, password, companyName } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Company email already registered" });

    const user = new User({ email, password, companyName, role: 'company' });
    await user.save();
    res.status(201).json({ message: "Company registered" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Universal Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Dummy token for demonstration purposes
    const token = Buffer.from(`${user._id}:${user.role}`).toString('base64');
    
    res.json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
