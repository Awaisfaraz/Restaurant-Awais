// backend/app.js
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://127.0.0.1:5173",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Import routes
const reservationRoutes = require("./routes/reservationRoute");

// Use routes
app.use("/api/v1/reservation", reservationRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Awais Kitchen API is running!",
    version: "1.0.0",
    endpoints: {
      reservation: "/api/v1/reservation/send",
      orders: "/api/v1/reservation/order/send",
      dashboard: "/api/v1/reservation/dashboard/stats",
    },
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling middleware
const { errorMiddleware, notFound } = require("./middlewares/error");
app.use(notFound);
app.use(errorMiddleware);

module.exports = app;
