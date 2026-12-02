
const mongoose = require("mongoose");
const Post = require("../backend/createPOstModel");
const toPostResponse = require("./postFunction");

const commentOnPost = async (req, res) => {
  try {
    const { comment, userId, userName } = req.body || {};

    if (!userId || typeof comment !== "string" || !comment.trim()) {
      return res.status(400).json({
        message: "A user and comment are required"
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

    const newComment = {
      id: new mongoose.Types.ObjectId().toString(),
      text: comment.trim(),
      userId: String(userId),
      userName: typeof userName === "string" ? userName.trim() : ""
    };

    post.comments.push(newComment);
    await post.save();

    return res.status(201).json({
      message: "Comment added",
      data: toPostResponse(post)
    });

  } catch (error) {
    console.error("Failed to add comment:", error);
    return res.status(500).json({
      message: "Failed to add comment"
    });
  }
};
module.exports = commentOnPost;