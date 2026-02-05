const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { transactionId } = req.body;

    const response = await axios.post(
      "https://ind.idv.hyperverge.co/v1/output",
      { transactionId },
      {
        headers: {
          appId: process.env.HV_APP_ID,
          appKey: process.env.HV_APP_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("❌ Output error:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to fetch outputs" });
  }
});

module.exports = router;
