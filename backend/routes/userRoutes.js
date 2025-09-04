const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const multer = require('multer');
const path = require('path');

// Multer setup (reuse from server.js or define here)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Create a new post with image
router.post('/posts', upload.single('image'), async (req, res) => {
  const { title, description, userId } = req.body;
  let imageUrl = '';
  if (req.file) {
    imageUrl = `/uploads/${req.file.filename}`;
  }
  try {
    const newPost = new Post({ title, description, userId, image: imageUrl });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create post', error: err.message });
  }
});

router.get('/posts/user/:userId', async (req, res) => {
  try {
    const userPosts = await Post.find({ userId: req.params.userId });
    res.json(userPosts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user posts', error: err.message });
  }
});

module.exports = router;