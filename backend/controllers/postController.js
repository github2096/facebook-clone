const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {
    const post = new Post({
      userId: req.user.id,
      content: req.body.content
    });

    await post.save();
    res.json(post);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPosts = async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
};