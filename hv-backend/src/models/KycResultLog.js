const mongoose = require("mongoose");

const KycResultLogSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true,      // 🔑 THIS
      index: true
    },
    appId: String,
    rawResults: Object
  },
  { timestamps: true }
);

module.exports = mongoose.model("KycResultLog", KycResultLogSchema);
