const mongoose = require("mongoose");

const meditationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  duration: { type: Number, required: true },
  category: { type: String, required: true },
  difficulty: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    default: "Beginner",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Meditation", meditationSchema);
