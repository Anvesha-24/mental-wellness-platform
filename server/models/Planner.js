const mongoose = require("mongoose");

const plannerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  done: {
    type: Boolean,
    default: false,
  },
  date: {
    type: Date,
    default: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("Planner", plannerSchema);
