const mongoose = require("mongoose");
const Post = require("../backend/createPOstModel");
const toPostResponse = require("./postFunction");

const reactToPost = async (req, res) => {
  try {
    const { reaction, userId } = req.body || {};

    if (!userId || !["like", "dislike"].includes(reaction)) {
      return res.status(400).json({
        message: "A valid user and reaction are required"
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

    const id = String(userId);
    const alreadySelected =
      reaction === "like"
        ? post.likes.includes(id)
        : post.dislikes.includes(id);

    post.likes = post.likes.filter((item) => item !== id);
    post.dislikes = post.dislikes.filter((item) => item !== id);
    if (!alreadySelected && reaction === "like") {
      post.likes.push(id);
    }
    if (!alreadySelected && reaction === "dislike") {
      post.dislikes.push(id);
    }

    await post.save();

    return res.json({
      message: "Reaction saved",
      data: toPostResponse(post)
    });

  } catch (error) {
    console.error("Failed to save reaction:", error);
    return res.status(500).json({
      message: "Failed to save reaction"
    });
  }
};

module.exports = reactToPost;