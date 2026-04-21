import express from "express";
import Person from "../models/Person.js";

const router = express.Router();

// ✅ CREATE
router.post("/", async (req, res) => {
  try {
    const newPerson = new Person(req.body);
    const saved = await newPerson.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ message: "Error adding person" });
  }
});

// ✅ READ
router.get("/", async (req, res) => {
  try {
    const data = await Person.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Person.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting person" });
  }
});

export default router;