require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Post = require('./models/Post');
const samplePosts = require('./data/samplePosts');

const app = express();
const PORT = process.env.PORT || 5000;
let isOffline = false;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
// For local development without a .env, we can fallback to a local URI
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => {
    console.error('MongoDB Connection Error: Server running in OFFLINE mode.');
    isOffline = true;
  });

// Routes

// GET all posts
app.get('/api/posts', async (req, res) => {
  if (isOffline) {
    return res.json(samplePosts);
  }
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    // If runtime error occurs (e.g. disconnected after start), fallback
    console.error("DB Error, falling back to sample data:", err.message);
    res.json(samplePosts);
  }
});

// POST a new post (for seeding or admin usage)
app.post('/api/posts', async (req, res) => {
  if (isOffline) {
    return res.status(503).json({ message: "Server is in offline mode. Cannot save new posts." });
  }

  const { title, summary, content } = req.body;
  const post = new Post({
    title,
    summary,
    content,
  });

  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
