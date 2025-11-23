// backend/Api/controllers/OrderController.js
const Order = require("../models/Order");

/**
 * Create order
 * POST /order
 * Protected (auth)
 */
const createOrder = async (req, res) => {
  try {
    // prefer authenticated user id from middleware
    const authUserId = req.user && (req.user.id || req.user._id);
    const userId = authUserId || req.body.userId;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const {
      items = [],
      totalAmount,
      paymentMethod,
      shippingAddress,
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order items required" });
    }
    if (typeof totalAmount !== "number") {
      return res.status(400).json({ message: "totalAmount must be a number" });
    }

    const order = new Order({
      userId,
      items,
      totalAmount,
      paymentMethod,
      shippingAddress,
      status: "Pending",
    });

    await order.save();

    return res.status(201).json({ message: "Order created", order });
  } catch (err) {
    console.error("createOrder error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

/**
 * Get orders for a user
 * GET /orders/user/:id
 * Protected (auth) — a user can fetch their own orders; admin can fetch any user's orders.
 */
const getUserOrders = async (req, res) => {
  try {
    const requestedUserId = req.params.id;
    const authUserId = req.user && (req.user.id || req.user._id);
    const isAdmin = req.user && req.user.role === "admin";

    // allow only if admin or user matches
    if (!isAdmin && authUserId && authUserId.toString() !== requestedUserId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const orders = await Order.find({ userId: requestedUserId }).sort({
      createdAt: -1,
    });
    return res.json(orders);
  } catch (err) {
    console.error("getUserOrders error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

/**
 * Get all orders (admin)
 * GET /orders
 * Protected + Admin
 */
const getAllOrders = async (req, res) => {
  try {
    const isAdmin = req.user && req.user.role === "admin";
    if (!isAdmin)
      return res.status(403).json({ message: "Admin access required" });

    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate("userId", "UserName Email");
    return res.json(orders);
  } catch (err) {
    console.error("getAllOrders error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

/**
 * Update order status (admin)
 * PUT /orders/:id
 * Protected + Admin
 */
const updateOrderStatus = async (req, res) => {
  try {
    const isAdmin = req.user && req.user.role === "admin";
    if (!isAdmin)
      return res.status(403).json({ message: "Admin access required" });

    const orderId = req.params.id;
    const { status, adminNotes } = req.body;
    if (!status) return res.status(400).json({ message: "Status is required" });

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    if (adminNotes) order.adminNotes = adminNotes;

    await order.save();

    return res.json({ message: "Order updated", order });
  } catch (err) {
    console.error("updateOrderStatus error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
};
