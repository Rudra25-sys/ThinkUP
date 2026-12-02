const Post = require("../backend/createPOstModel");
const toPostResponse = require("./postFunction");

async function getPost(req, res) {
  try {
    const posts = await Post.find().sort({ _id: 1 });

    return res.json({
      message: "Posts fetched successfully",
      data: posts.map(toPostResponse),
    });
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return res.status(500).json({
      message: "Failed to fetch posts",
    });
  }
}

module.exports = getPost;