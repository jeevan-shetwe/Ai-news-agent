const Post = require('../models/Post');

exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({ ...req.body, author: req.userId });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const posts = await Post.find(filter).populate('author', 'name email').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name email');
    if (!post) return res.status(404).json({ message: 'Not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPostsByCategory = async (req, res) => {
  try {
    const category = req.params.category;
    const posts = await Post.find({ category }).populate('author', 'name email').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Development helper: seed sample posts
exports.seedPosts = async (req, res) => {
  try {
    const sample = [
      { title: 'AI in Sports Analytics', content: 'How AI is changing scouting and performance tracking.', category: 'sports' },
      { title: 'Election Forecasting with ML', content: 'Models and pitfalls in political forecasting.', category: 'politics' },
      { title: 'Generative Models in Tech', content: 'Latest trends in generative AI and applications.', category: 'technology' },
      { title: 'Local Team Wins', content: 'A quick recap of last night\'s game and highlights.', category: 'sports' },
    ];
    // create or replace sample posts (not assigning authors)
    await Post.create(sample);
    res.json({ message: 'Seeded sample posts' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (String(post.author) !== String(req.userId)) return res.status(403).json({ message: 'Forbidden' });
    Object.assign(post, req.body);
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (String(post.author) !== String(req.userId)) return res.status(403).json({ message: 'Forbidden' });
    await post.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
