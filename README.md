## HyperVerge Backend Integration

### Features
- SDK auth token generation
- Webhook listener for results
- Logs API integration
- Outputs API integration

### APIs
- GET /auth
- POST /results
- POST /outputs

### Tech Stack
- Node.js
- Express
- Axios

### Flow
1. Frontend calls /auth
2. SDK runs workflow
3. HyperVerge hits /results webhook
4. Backend fetches logs
5. Frontend fetches final outputs
