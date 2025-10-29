const mongoose = require("mongoose");

// ✅ Define the schema for storing each user's meditation history
const userMeditationHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, // Reference to the User model
    ref: "User",
    required: true,
  },
  meditationId: {
    type: mongoose.Schema.Types.ObjectId, // Reference to the Meditation model
    ref: "Meditation",
    required: true,
  },
  durationCompleted: {
    type: Number, // Duration in minutes or seconds (based on your design)
    required: true,
  },
  completedAt: {
    type: Date,
    default: Date.now, // Auto-filled with current date/time
  },
  feedback: {
    type: String, // Optional feedback from user
  },
});

// ✅ Correct export syntax
module.exports = mongoose.model("UserMeditationHistory", userMeditationHistorySchema);
