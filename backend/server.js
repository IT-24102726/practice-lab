import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// =====================
// MIDDLEWARE
// =====================
app.use(express.json());

// ✅ CORS FIX (allow your Vercel frontend)
app.use(cors({
  origin: [
    "https://practice-lab-three.vercel.app", // your frontend
    "http://localhost:5173" // local testing
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// =====================
// DATABASE CONNECTION
// =====================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB ERROR:", err));

// =====================
// MODEL
// =====================
const personSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

const Person = mongoose.model("Person", personSchema);

// =====================
// ROUTES
// =====================

// test route
app.get("/", (req, res) => {
  res.send("API Running");
});

// GET all persons
app.get("/api/person", async (req, res) => {
  try {
    const data = await Person.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

// ADD person
app.post("/api/person", async (req, res) => {
  try {
    const newPerson = new Person(req.body);
    await newPerson.save();
    res.json({ message: "Person added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error adding data" });
  }
});

// DELETE person
app.delete("/api/person/:id", async (req, res) => {
  try {
    await Person.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting data" });
  }
});

// =====================
// SERVER
// =====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});