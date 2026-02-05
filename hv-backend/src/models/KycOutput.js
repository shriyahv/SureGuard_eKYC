const mongoose = require("mongoose");

const KycOutputSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true,   // ← critical
      index: true
    },
    status: String,
    rawOutput: Object
  },
  { timestamps: true }
);

module.exports = mongoose.model("KycOutput", KycOutputSchema);
