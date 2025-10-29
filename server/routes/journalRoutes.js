const express = require("express");
const router = express.Router();
const Journal = require("../models/Journal");
const auth = require("../middleware/auth");

// 🧩 GET all journal entries for logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const entries = await Journal.find({ user: req.user._id }) // ✅ FIXED
      .sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    console.error("Error fetching journal entries:", err.message);
    res.status(500).json({ message: "Server error fetching journal entries" });
  }
});

// 🆕 POST new journal entry (for logged-in user)
router.post("/", auth, async (req, res) => {
  try {
    const { title, date, content } = req.body;

    const newEntry = new Journal({
      user: req.user._id, // ✅ FIXED
      title,
      date,
      content,
    });

    const saved = await newEntry.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating journal entry:", err.message);
    res.status(500).json({ message: "Server error creating journal entry" });
  }
});

// 🗑️ DELETE an entry (only if it belongs to the user)
router.delete("/:id", auth, async (req, res) => {
  try {
    const entry = await Journal.findOne({ _id: req.params.id, user: req.user._id }); // ✅ FIXED
    if (!entry) return res.status(404).json({ message: "Journal entry not found or unauthorized" });

    await entry.deleteOne();
    res.json({ message: "Entry deleted successfully" });
  } catch (err) {
    console.error("Error deleting journal entry:", err.message);
    res.status(500).json({ message: "Server error deleting journal entry" });
  }
});

module.exports = router;
