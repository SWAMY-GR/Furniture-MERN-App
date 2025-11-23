const User = require("../models/User");
const Product = require("../models/Product");
const Seller = require("../models/Seller");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Admin login
const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if credentials match admin
    if (email === "swamygr49@gmail.com" && password === "123456789") {
      const token = jwt.sign(
        { email, role: "admin" },
        process.env.JWT_SECRET || "fallback_secret"
      );
      res.json({ token, message: "Admin login successful" });
    } else {
      res.status(401).json({ message: "Invalid admin credentials" });
    }
  } catch (error) {
    console.error("Error during admin login:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get pending products
const getPendingProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "pending" }).populate(
      "sellerId"
    );
    res.json(products);
  } catch (error) {
    console.error("Error fetching pending products:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Approve product
const approveProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByIdAndUpdate(
      id,
      { status: "approved" },
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product approved successfully", product });
  } catch (error) {
    console.error("Error approving product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Reject product
const rejectProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByIdAndUpdate(
      id,
      { status: "rejected" },
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product rejected successfully", product });
  } catch (error) {
    console.error("Error rejecting product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get approved products
const getApprovedProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "approved" }).populate(
      "sellerId"
    );
    res.json(products);
  } catch (error) {
    console.error("Error fetching approved products:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get rejected products
const getRejectedProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "rejected" }).populate(
      "sellerId"
    );
    res.json(products);
  } catch (error) {
    console.error("Error fetching rejected products:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Add seller
const addSeller = async (req, res) => {
  const { name, email, storeName, phone, password } = req.body;

  try {
    // Check if seller already exists
    const existingSeller = await Seller.findOne({ email });
    if (existingSeller) {
      return res.status(400).json({ message: "Seller already exists" });
    }

    // Hash the password
    const hashedPassword = bcrypt.hashSync(password, 10);

    const newSeller = new Seller({
      name,
      email,
      storeName,
      phone,
      password: hashedPassword,
    });

    const savedSeller = await newSeller.save();
    res.json({ message: "Seller added successfully", seller: savedSeller });
  } catch (error) {
    console.error("Error adding seller:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get analytics
const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalSellers = await Seller.countDocuments();
    const totalProducts = await Product.countDocuments();
    const approvedCount = await Product.countDocuments({ status: "approved" });
    const rejectedCount = await Product.countDocuments({ status: "rejected" });
    const pendingCount = await Product.countDocuments({ status: "pending" });

    // Mock revenue data for the chart
    const revenueData = [
      { month: "Jan", revenue: 4000 },
      { month: "Feb", revenue: 3000 },
      { month: "Mar", revenue: 5000 },
      { month: "Apr", revenue: 4500 },
      { month: "May", revenue: 6000 },
      { month: "Jun", revenue: 5500 },
    ];

    const analytics = {
      totalUsers,
      totalSellers,
      totalProducts,
      approvedCount,
      rejectedCount,
      pendingCount,
      chartData: [
        { name: "Approved", value: approvedCount },
        { name: "Rejected", value: rejectedCount },
        { name: "Pending", value: pendingCount },
      ],
      revenueData,
    };

    res.json(analytics);
  } catch (error) {
    console.error("Error fetching analytics:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  adminLogin,
  getPendingProducts,
  approveProduct,
  rejectProduct,
  getApprovedProducts,
  getRejectedProducts,
  getUsers,
  addSeller,
  getAnalytics,
};
