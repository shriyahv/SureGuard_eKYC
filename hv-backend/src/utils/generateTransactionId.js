module.exports = function generateTransactionId() {
  return `txn_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
};
