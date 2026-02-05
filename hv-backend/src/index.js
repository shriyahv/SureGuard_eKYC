require("dotenv").config();

const express = require("express");

const connectDB = require("./db");
connectDB();


const app = express();

// 🔑 CONNECT TO MONGODB FIRST
connectDB();

app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
const webhookModule = require("./routes/webhook"); // { router, transactionStatusStore }
const statusRoutes = require("./routes/status");
const outputRoutes = require("./routes/outputs");

// Middleware
app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, ngrok-skip-browser-warning"
  );
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// Routes (AFTER app exists)
app.use("/auth", authRoutes);
app.use("/results", webhookModule.router); // webhook receiver
app.use("/status", statusRoutes);          // frontend polling
app.use("/outputs", outputRoutes);

app.get("/", (_, res) => res.send("Backend running"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("🚀 Server running on port", PORT);
  console.log("🔐 Using workflow:", process.env.HV_WORKFLOW_ID);
});
