const blogModel = require("../model/blogModel");

const addBlog = async (req, res) => {
  const { title, content, imgurl, author_id } = req.body;

  const newBlog = await blogModel.create({ title, content, imgurl, author_id });
  res.status(200).json({ message: "Blog added" });
};

const show = async (req, res) => {
  const result = await blogModel.find();
  res.status(200).json(result);
};

const showOne = async (req, res) => {
  const result = await blogModel.findById(req.params.id);
  res.status(200).json(result);
};

const update = async (req, res) => {
  const { title, content, imgurl } = req.body;
  const result = await blogModel.findByIdAndUpdate(req.params.id, req.body);
  res.status(200).json(result);
};

const delete_blog = async (req, res) => {
  const result = await blogModel.findByIdAndDelete(req.params.id);
  res.status(200).json(result);
};

module.exports = { addBlog, show, showOne, update, delete_blog };
