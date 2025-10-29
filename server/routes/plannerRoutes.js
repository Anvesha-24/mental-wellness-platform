const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Planner = require("../models/Planner");

// 📅 Get all tasks (optionally filter by date)
router.get("/", auth, async (req, res) => {
  try {
    const { date } = req.query;
    const query = { user: req.user._id };

    if (date) {
      query.date = date; // ✅ Only fetch tasks for the selected date
    }

    const tasks = await Planner.find(query).sort({ createdAt: -1 }); // ✅ lowercase 'sort'
    res.json(tasks);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ➕ Add a new task
router.post("/", auth, async (req, res) => {
  try {
    const { title, date } = req.body;
    const newTask = await Planner.create({ user: req.user._id, title, date });
    res.json(newTask);
  } catch (err) {
    console.error("Error adding task:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Update task (toggle done, edit, etc.)
router.put("/:id", auth, async (req, res) => {
  try {
    const updated = await Planner.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🗑️ Delete task
router.delete("/:id", auth, async (req, res) => {
  try {
    await Planner.findByIdAndDelete(req.params.id);
    res.json({ msg: "Task deleted" });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
