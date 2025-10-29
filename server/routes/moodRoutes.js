const express = require("express");
const router = express.Router();
const Mood = require("../models/Mood");
const auth = require("../middleware/auth"); // JWT middleware

// ✅ Add Mood Entry
router.post("/", auth, async (req, res) => {
  try {
    const { level, text } = req.body;

    if (!level) {
      return res.status(400).json({ message: "Mood level is required" });
    }

    const mood = new Mood({
      user: req.user._id,
      level,
      text,
    });

    await mood.save();
    res.status(201).json(mood);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Get All Moods for Logged-in User
router.get("/", auth, async (req, res) => {
  try {
    const moods = await Mood.find({ user: req.user._id }).sort({ date: -1 });
    res.json(moods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Delete a Mood Entry
router.delete("/:id", auth, async (req, res) => {
  try {
    const mood = await Mood.findById(req.params.id);

    if (!mood) {
      return res.status(404).json({ message: "Mood not found" });
    }

    if (mood.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await mood.deleteOne();
    res.json({ message: "Mood deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
