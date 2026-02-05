const express = require("express");
const router = express.Router();
const { generateAuthToken } = require("../services/hvAuth");

router.get("/", async (req, res) => {
  try {
    const data = await generateAuthToken();
    res.json(data);
  } catch (err) {
    console.error("❌ Auth error:", err.response?.data || err.message);
    res.status(500).json({
      error: "Failed to generate auth token",
      hvError: err.response?.data || err.message
    });
  }
});

module.exports = router;
