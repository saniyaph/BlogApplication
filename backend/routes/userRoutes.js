const express = require("express");
const {
  register,
  login,
  home,
  logout,
} = require("../controller/userController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/home", home);
router.post("/logout", logout);

module.exports = router;
