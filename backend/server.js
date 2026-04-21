import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// import your routes
import personRoutes from "./routes/route.js";

dotenv.config();

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(express.json());

app.use(cors({
  origin: [
    "https://practice-lab-three.vercel.app", // your frontend
    "http://localhost:5173"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// ======================
// DATABASE CONNECTION
// ======================
mongoose.set("strictQuery", false);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => {
    console.error("MongoDB error:", err);
    process.exit(1);
  });

// ======================
// ROUTES
// ======================

// root test route
app.get("/", (req, res) => {
  res.send("Server is working ✅");
});

// use your route.js
app.use("/api/person", personRoutes);

// ======================
// SERVER (IMPORTANT)
// ======================
const PORT = process.env.PORT || 8080;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});