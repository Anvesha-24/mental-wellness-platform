const express = require("express");
const router = express.Router();
const OpenAI = require("openai");

// ✅ Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ Chat route
router.post("/", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message required" });

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // ✅ correct model
      messages: [
        {
          role: "system",
          content:
            "You are a friendly mental wellness assistant. Detect the user's mood and provide supportive, calming, and positive advice.",
        },
        { role: "user", content: message },
      ],
    });

    const reply = response.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error("Chat error:", err.response?.data || err.message || err);
    res.status(500).json({ error: "Failed to get response from AI" });
  }
});

module.exports = router;

