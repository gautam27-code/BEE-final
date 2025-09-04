const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (user) {
    res.json({ success: true, role: user.role, userId: user._id });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Register
router.post('/register', async (req, res) => {
  const { email, password, role } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }
  const newUser = new User({ email, password, role });
  await newUser.save();
  res.status(201).json({ success: true, message: 'User registered successfully' });
});

module.exports = router;