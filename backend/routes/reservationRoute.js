// backend/routes/reservationRoute.js
const express = require("express");
const router = express.Router();
const {
  createReservation,
  getAllReservations,
  getReservationById,
  updateReservation,
  deleteReservation,
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  getDashboardStats,
} = require("../controller/reservation");

// ============ RESERVATION ROUTES ============
router.post("/send", createReservation);
router.get("/all", getAllReservations);
router.get("/:id", getReservationById);
router.put("/:id", updateReservation);
router.delete("/:id", deleteReservation);

// ============ ORDER ROUTES ============
router.post("/order/send", createOrder);
router.get("/orders/all", getAllOrders);
router.get("/order/:id", getOrderById);
router.put("/order/:id", updateOrder);
router.delete("/order/:id", deleteOrder);

// ============ DASHBOARD ROUTE ============
router.get("/dashboard/stats", getDashboardStats);

module.exports = router;
