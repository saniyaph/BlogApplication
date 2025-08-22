const session = require("express-session");
const User = require("../model/userModel");
const bcrypt = require("bcryptjs");

// Register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User Registered Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error registering user", error: err });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // store session
    req.session.user = { id: user._id, name: user.name, email: user.email };

    res.status(200).json({
      message: "Login success",
      user: req.session.user,
    });
  } catch (err) {
    res.status(500).json({ message: "Error logging in", error: err });
  }
};

// Home (only for logged in users)
const home = (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Not authorized" });
  }
  res.status(200).json({
    message: `Welcome ${req.session.user.name}`,
    user: req.session.user,
    isLoggedIn: true,
  });
};

//logout
const logout = (req, res) => {
  if (req.session.user) {
    req.session.destroy((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      res.clearCookie("connect.sid"); // clear cookie
      return res.status(200).json({ message: "Logged out successfully" });
    });
  } else {
    return res.status(400).json({ message: "No active session" });
  }
};

module.exports = { register, login, home, logout };
