import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Routes
app.use("/auth", authRoutes);

// Debug log (to confirm file runs)
console.log("Server file running...");

// Route test
app.get("/", (req, res) => {
  res.send("Server is working ✅");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// PORT from env
const PORT = process.env.PORT || 8000;

// START SERVER (MOST IMPORTANT)
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});