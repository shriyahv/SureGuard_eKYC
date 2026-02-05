const express = require("express");
const router = express.Router();

// In-memory status store for frontend polling
const transactionStatusStore = {};

// Final statuses only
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

    const { transactionId, applicationStatus } = req.body;

    if (!transactionId) {
      console.warn("Webhook without transactionId");
      return res.sendStatus(200);
    }

    // Always update status (frontend uses this)
    transactionStatusStore[transactionId] = {
      status: applicationStatus,
      isFinal: FINAL_STATUSES.includes(applicationStatus),
      updatedAt: new Date().toISOString()
    };

    // Do nothing else
    // Webhook is ONLY a signal, not a data fetcher
    return res.sendStatus(200);
  } catch (err) {
    console.error("Webhook error:", err.message);
    return res.sendStatus(200); // never fail webhook
  }
});

module.exports = { router, transactionStatusStore };
