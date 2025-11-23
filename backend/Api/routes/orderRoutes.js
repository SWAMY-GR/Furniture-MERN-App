// backend/Api/routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/OrderController");
const { auth } = require("../middleware/auth"); // assumes this verifies token and sets req.user

// Create order (user) - POST /order
router.post("/order", auth, createOrder);

// Get orders for a user - GET /orders/user/:id
router.get("/orders/user/:id", auth, getUserOrders);

// Admin: get all orders - GET /orders
router.get("/orders", auth, getAllOrders);

// Admin: update order status - PUT /orders/:id
router.put("/orders/:id", auth, updateOrderStatus);

module.exports = router;
