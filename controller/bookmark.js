const mongoose = require("mongoose");
const Post = require("../backend/createPOstModel");
const toPostResponse = require("./postFunction");

const bookmark = async (req, res) => {
  try {
    const { userId } = req.body || {};

    if (!userId) {
      return res.status(400).json({
        message: "A valid user is required"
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
    const alreadyBookmarked = post.bookmarks.includes(id);
    if (alreadyBookmarked) {
      post.bookmarks = post.bookmarks.filter((item) => item !== id);
    } else {
      post.bookmarks.push(id);
    }

    await post.save();

    return res.json({
      message: "Bookmark updated",
      data: toPostResponse(post)
    });

  } catch (error) {
    console.error("Failed to update bookmark:", error);
    return res.status(500).json({
      message: "Failed to update bookmark"
    });
  }
};
module.exports = bookmark;