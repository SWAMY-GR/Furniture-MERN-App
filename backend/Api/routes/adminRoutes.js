const express = require("express");
const router = express.Router();
const {
  adminLogin,
  getPendingProducts,
  approveProduct,
  rejectProduct,
  getApprovedProducts,
  getRejectedProducts,
  getUsers,
  addSeller,
  getAnalytics,
} = require("../controllers/adminController");

// Admin login
router.post("/login", adminLogin);

// Product management
router.get("/products/pending", getPendingProducts);
router.post("/products/approve/:id", approveProduct);
router.post("/products/reject/:id", rejectProduct);
router.get("/products/approved", getApprovedProducts);
router.get("/products/rejected", getRejectedProducts);

// User management
router.get("/users", getUsers);

// Seller management
router.post("/add-seller", addSeller);

// Analytics
router.get("/stats", getAnalytics);
router.get("/revenue", getAnalytics);

module.exports = router;
