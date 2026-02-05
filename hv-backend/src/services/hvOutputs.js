const axios = require("axios");

async function fetchOutputs(transactionId) {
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

  return response.data;
}

module.exports = fetchOutputs;
