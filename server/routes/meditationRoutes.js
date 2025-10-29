const express = require("express");
const router = express.Router();
const meditationController = require("../controllers/meditationController");
const authMiddleware = require("../middleware/auth");
const Meditation = require("../models/Meditation"); // ✅ Add this line

// 🧩 Temporary route to insert sample data (must be ABOVE "/:id")
// routes/meditationRoutes.js
router.post("/seed", async (req, res) => {
  try {
    await Meditation.insertMany([
      {
        title: "Morning Calm",
        category: "Mindfulness",
        description: "Start your day with positive energy.",
        mediaURL: "/audio/morning.mp3",
        duration: 10,
        difficulty: "Beginner",
      },
      {
        title: "Deep Focus",
        category: "Concentration",
        description: "Improve focus with breathing techniques.",
        mediaURL: "/audio/focus.mp3",
        duration: 15,
        difficulty: "Intermediate",
      },
      {
        title: "Evening Relaxation",
        category: "Relaxation",
        description: "Wind down before bed with this peaceful meditation.",
        mediaURL: "/audio/evening.mp3",
        duration: 20,
        difficulty: "Beginner",
      },
    ]);

    res.send("Meditations seeded successfully!");
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// public routes
router.get("/", meditationController.getMeditations);
router.get("/:id", meditationController.getMeditationById);

// protected routes
router.post("/record", authMiddleware, meditationController.recordMeditation);
router.post("/stats/user", authMiddleware, meditationController.getUserStats);

module.exports = router;
