const Post = require("../backend/createPOstModel");
const toPostResponse = require("./postFunction");

const createPost = async (req, res) => {
  const { post, userName, userId, image } = req.body || {};

  if (typeof post !== "string" || !post.trim()) {
    return res.status(400).json({
      message: "Post cannot be empty",
    });
  }

  if (post.trim().length > 500) {
    return res.status(400).json({
      message: "Post cannot exceed 500 characters",
    });
  }

  if (
    image !== undefined &&
    image !== null &&
    (typeof image !== "string" ||
      image.length > 2800000 ||
      !/^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(image))
  ) {
    return res.status(400).json({
      message: "Image must be a supported image smaller than 2 MB",
    });
  }

  try {
    const savedPost = await Post.create({
      post: post.trim(),
      userName: typeof userName === "string" ? userName.trim() : "",
      userId: userId == null ? "" : String(userId),
      image: image || null,
    });
    return res.status(201).json({
      message: "Post created successfully",
      data: toPostResponse(savedPost),
    });
  } catch (error) {
    console.error("Failed to create post:", error);
    return res.status(500).json({
      message: "Failed to save post",
    });
  }
};

module.exports = createPost;
