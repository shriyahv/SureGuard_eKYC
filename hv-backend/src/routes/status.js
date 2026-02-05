const express = require("express");
const router = express.Router();
const { transactionStatusStore } = require("./webhook");

router.get("/:transactionId", (req, res) => {
  const { transactionId } = req.params;

  const status = transactionStatusStore[transactionId];

  if (!status) {
    return res.json({
      ready: false
    });
  }

  return res.json({
    ready: true,
    status: status.status
  });
});

module.exports = router;
