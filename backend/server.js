require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();

// ✅ Middleware FIRST
app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

// ✅ Connect DB
connectDB();

// ✅ Routes AFTER middleware
app.use("/api/users", userRoutes);
app.use("/posts", postRoutes);

// ✅ Server start
app.listen(process.env.PORT || 5000, () => {
  console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
});