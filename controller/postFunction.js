const toPostResponse = (post) => {
  const data = typeof post.toObject === "function" ? post.toObject() : post;
  return {
    ...data,
    id: String(data._id),
  };
};

module.exports = toPostResponse;