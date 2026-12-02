
const mongoose = require("mongoose");
const Post = require("../backend/createPOstModel");
const toPostResponse = require("./postFunction");

const editPost = async (req, res) => {
  try {
    const { post, userId } = req.body || {};

    if (typeof post !== "string" || !post.trim() || !userId) {
      return res.status(400).json({
        message: "Post and user ID are required"
      });
    }

    if (post.trim().length > 500) {
      return res.status(400).json({
        message: "Post cannot exceed 500 characters"
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    const oldPost = await Post.findById(req.params.id);
    if (!oldPost) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    if (String(oldPost.userId) !== String(userId)) {
      return res.status(403).json({
        message: "You can only edit your own posts"
      });
    }

    oldPost.post = post.trim();
    await oldPost.save();

    return res.json({
      message: "Post updated",
      data: toPostResponse(oldPost)
    });

  } catch (error) {
    console.error("Failed to edit post:", error);
    return res.status(500).json({
      message: "Failed to edit post"
    });
  }
};

module.exports = editPost;