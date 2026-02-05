const axios = require("axios");

const HV_AUTH_URL =
  "https://ind-state.idv.hyperverge.co/v2/auth/token";

exports.generateAuthToken = async () => {
  console.log("🔐 Using workflow:", process.env.HV_WORKFLOW_ID);

  const transactionId = `txn_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

  const response = await axios.post(
    HV_AUTH_URL,
    {
      appId: process.env.HV_APP_ID,
      appKey: process.env.HV_APP_KEY,
      workflowId: process.env.HV_WORKFLOW_ID,
      transactionId,
      expiry: 86400
    },
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  console.log("✅ HyperVerge auth raw response:");
  console.log(JSON.stringify(response.data, null, 2));

  return {
    // ✅ CORRECT KEY
    authToken: response.data.result.authToken,
    transactionId
  };
};
