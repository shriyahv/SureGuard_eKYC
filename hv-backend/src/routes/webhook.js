const express = require("express");
const router = express.Router();

const { fetchLogs } = require("../services/hvLogs");
const fetchOutputs = require("../services/hvOutputs");

const KycResultLog = require("../models/KycResultLog");
const KycOutput = require("../models/KycOutput");

// Temporary in-memory store (for frontend polling / debug)
const transactionStatusStore = {};

// Final statuses ONLY — results are valid only after these
const FINAL_STATUSES = [
  "auto_approved",
  "auto_declined",
  "needs_review",
  "manually_approved",
  "manually_declined",
  "error",
  "user_cancelled"
];

router.post("/", async (req, res) => {
  try {
    console.log("Webhook received:", req.body);

    const { transactionId, applicationStatus, appId } = req.body;

    if (!transactionId) {
      console.warn("Webhook without transactionId");
      return res.sendStatus(200);
    }

    // Always update status (for UI polling)
    transactionStatusStore[transactionId] = {
      status: applicationStatus,
      updatedAt: new Date().toISOString()
    };

    // 🚫 IMPORTANT FIX:
    // Do NOT fetch Results / Outputs for intermediate states
    if (!FINAL_STATUSES.includes(applicationStatus)) {
      return res.sendStatus(200);
    }

    /* -------------------- OUTPUTS API -------------------- */
    try {
      const outputs = await fetchOutputs(transactionId);

      await KycOutput.findOneAndUpdate(
        { transactionId },
        {
          transactionId,
          status: applicationStatus,
          rawOutput: outputs
        },
        { upsert: true }
      );

      console.log("Outputs stored for", transactionId);
    } catch (err) {
      console.warn("Outputs API failed for", transactionId);
    }

    /* -------------------- RESULTS API -------------------- */
    let logs = null;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        logs = await fetchLogs(transactionId);
        break;
      } catch {
        await new Promise(r => setTimeout(r, 3000));
      }
    }

    if (logs) {
      await KycResultLog.findOneAndUpdate(
        { transactionId },
        {
          transactionId,
          appId,
          rawResults: logs
        },
        { upsert: true }
      );

      console.log("Results stored for", transactionId);
    } else {
      console.warn("Results not ready for", transactionId);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook handler error:", err.message);
    res.sendStatus(200); // never fail webhook
  }
});

module.exports = { router, transactionStatusStore };
