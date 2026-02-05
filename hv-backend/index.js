require("dotenv").config();
const express = require("express");

const connectDB = require("./src/db");

const app = express();

// 🔑 CONNECT TO MONGODB FIRST
connectDB();

app.use(express.json());
