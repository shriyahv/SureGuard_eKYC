const express = require("express");
const router = express.Router();

const fetchOutputs = require("../services/hvOutputs");

router.post("/", async (req, res) => {
  console.log("Outputs endpoint hit with body:", req.body);

  try {
    const { transactionId } = req.body || {};

    if (!transactionId) {
      return res.status(400).json({
        error: "transactionId is required",
        example: { transactionId: "txn_1770196865642_2505" }
      });
    }

    if (typeof transactionId !== "string" || transactionId.trim().length === 0) {
      return res.status(400).json({
        error: "transactionId must be a non-empty string"
      });
    }

    const output = await fetchOutputs(transactionId.trim());
    return res.status(200).json(output);
  } catch (err) {
    console.error("Outputs API error:", err.message);
    return res.status(500).json({
      error: "Failed to fetch outputs"
    });
  }
});

module.exports = router;
