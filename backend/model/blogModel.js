const mongoose = require("mongoose");

const blogSchema = mongoose.Schema({
  title: String,
  content: String,
  imgurl: String,
  author_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", //  reference to User model
    required: true,
  },
});

const blogModel = mongoose.model("blog", blogSchema);

module.exports = blogModel;
