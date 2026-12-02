const mongoose = require("mongoose");
const Post = require("../backend/createPOstModel");

const deletePost = async (req, res) => {
  try {
    const { userId } = req.body || {};

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required"
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    if (String(post.userId) !== String(userId)) {
      return res.status(403).json({
        message: "You can only delete your own posts"
      });
    }

    await post.deleteOne();

    return res.json({
      message: "Post deleted"
    });

  } catch (error) {
    console.error("Failed to delete post:", error);
    return res.status(500).json({
      message: "Failed to delete post"
    });
  }
};

module.exports = deletePost;