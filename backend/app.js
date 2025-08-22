const express = require("express");
const session = require("express-session");
const cors = require("cors");
const connectDB = require("./db/db");
const userRoutes = require("./routes/userRoutes");
const blogRouter = require("./routes/blogRoutes");

const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(
  session({
    secret: "mysecret",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // secure: true only with HTTPS
  })
);

// Routes
app.use("/api", userRoutes);
app.use("/api", blogRouter);
app.listen(4000, () => console.log("Server running on port 4000"));
