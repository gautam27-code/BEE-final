const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');

// Get all posts (with user email)
router.get('/posts', async (req, res) => {
  const posts = await Post.find().populate('userId', 'email');
  res.json(posts);
});

// Delete a post (admin only)
router.delete('/posts/:id', async (req, res) => {
  const role = req.query.role;
  if (role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Unauthorized' });
  }
  const deletedPost = await Post.findByIdAndDelete(req.params.id);
  if (!deletedPost) {
    return res.status(404).json({ success: false, message: 'Post not found' });
  }
  res.json({ success: true, message: 'Post deleted successfully' });
});

// Get all users (admin only)
router.get('/users', async (req, res) => {
  const role = req.query.role;
  if (role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Unauthorized' });
  }
  const users = await User.find();
  res.json(users);
});

module.exports = router;