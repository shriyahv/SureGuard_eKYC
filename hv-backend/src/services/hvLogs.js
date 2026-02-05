const axios = require("axios");

async function fetchLogs(transactionId) {
  console.log("🚨🚨🚨 fetchLogs() CALLED with", transactionId);

  const response = await axios.post(
    "https://ind.idv.hyperverge.co/v1/link-kyc/results",
    { transactionId },
    {
      headers: {
        appId: process.env.HV_APP_ID,
        appKey: process.env.HV_APP_KEY,
        "Content-Type": "application/json"
      }
    }
  );

  console.log("🚨🚨🚨 Results API RESPONSE RECEIVED");
  return response.data;
}

module.exports = { fetchLogs };
