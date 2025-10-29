// controllers/meditationController.js

const Meditation = require("../models/Meditation");
const UserMeditationHistory = require("../models/UserMeditationHistory");

// --------------------------------------------------
// Get all meditations (optional category filter)
// --------------------------------------------------
exports.getMeditations = async (req, res) => {
  try {
    const { category } = req.query;
    let filter = {};
    if (category) filter.category = category;

    const meditations = await Meditation.find(filter).sort({ createdAt: -1 });
    res.json(meditations);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// Get a single meditation by ID
// --------------------------------------------------
exports.getMeditationById = async (req, res) => {
  try {
    const meditation = await Meditation.findById(req.params.id);
    if (!meditation)
      return res.status(404).json({ message: "Meditation not found" });
    res.json(meditation);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// Record a user meditation session
// --------------------------------------------------
exports.recordMeditation = async (req, res) => {
  try {
    const { meditationId, durationCompleted, feedback } = req.body;
    const userId = req.user._id; // set by authentication middleware

    const record = new UserMeditationHistory({
      userId,
      meditationId,
      durationCompleted,
      feedback,
      completedAt: new Date(), // ✅ Ensure completedAt is saved
    });

    await record.save();

    res.json({ message: "Meditation session recorded", record });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// Get user meditation statistics for dashboard/graph
// --------------------------------------------------
exports.getUserStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // 🧠 Fetch all user meditation sessions
    const history = await UserMeditationHistory.find({ userId })
      .populate("meditationId", "title category duration")
      .sort({ completedAt: -1 });

    // 🧩 Calculate total sessions
    const sessions = history.length;

    // 🧩 Calculate total time spent
    const totalTime = history.reduce(
      (sum, h) => sum + (h.durationCompleted || 0),
      0
    );

    // 🧩 Calculate daily streak
    let streak = 0;
    if (history.length > 0) {
      // Sort oldest → newest to calculate continuous days
      const sortedHistory = history.slice().reverse();
      let currentStreak = 1;

      for (let i = 1; i < sortedHistory.length; i++) {
        const prev = new Date(sortedHistory[i - 1].completedAt);
        const curr = new Date(sortedHistory[i].completedAt);
        const diffDays = Math.floor((curr - prev) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          currentStreak++;
        } else if (diffDays > 1) {
          currentStreak = 1; // reset streak
        }
      }

      streak = currentStreak;
    }

    // 🧩 Format history for frontend graph
    const formattedHistory = history.map((h) => ({
      date: h.completedAt,
      duration: h.durationCompleted,
      meditation: h.meditationId?.title,
      category: h.meditationId?.category,
    }));

    // ✅ Return stats summary
    res.json({
      sessions,
      totalTime,
      streak,
      history: formattedHistory,
    });
  } catch (err) {
    console.error("Error fetching meditation stats:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
