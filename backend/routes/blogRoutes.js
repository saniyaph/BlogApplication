const express = require("express");
const {
  addBlog,
  show,
  update,
  delete_blog,
  showOne,
} = require("../controller/blogController");

const blogRouter = express.Router();

blogRouter.post("/add", addBlog);
blogRouter.get("/", show);
blogRouter.get("/:id", showOne);
blogRouter.patch("/:id", update);
blogRouter.delete("/:id", delete_blog);

module.exports = blogRouter;
