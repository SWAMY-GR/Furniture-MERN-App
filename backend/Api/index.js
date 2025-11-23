/* eslint-disable eqeqeq */
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const products = require("./products");
const blogs = require("./blogs");
const ClientReview = require("./ClientReview");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const users = require("./Users");
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const bodyParser = require("body-parser");

// Import admin routes
const adminRoutes = require("./routes/adminRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ------------------------------------------------------------
//  FIX: Load MongoDB URI with fallback if .env missing
// ------------------------------------------------------------
const MONGO_URI =
  "mongodb+srv://Swamy-GR:swamy12345@cluster0.x8u4s13.mongodb.net/mern_db?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() =>
    console.log(
      "✅ Connected to MongoDB:",
      MONGO_URI.includes("mongodb+srv") ? "Atlas Cluster" : "Local DB"
    )
  )
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// ------------------------------------------------------------
// Mail transporter
// ------------------------------------------------------------
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "furnipro322@gmail.com",
    pass: "evgukwryjbbxgyst",
  },
});

// ------------------------------------------------------------
// MODELS & CONFIG
// ------------------------------------------------------------
const User = require("./models/User");
const secretKey = process.env.JWT_SECRET || "fallback_secret";

// ------------------------------------------------------------
// ROUTES
// ------------------------------------------------------------
app.get("/", (req, res) => {
  res.send("Welcome to the Furniture Shop API...");
});

// PRODUCTS
app.get("/products", (req, res) => res.send(products));
app.get("/products/:id", (req, res) =>
  res.send(products.find((item) => item.id == req.params.id))
);

// BLOGS
app.get("/blogs", (req, res) => res.send(blogs));
app.get("/blogs/:id", (req, res) =>
  res.send(blogs.find((item) => item.id == req.params.id))
);
app.get("/blogs/comments/:id", (req, res) =>
  res.send(blogs.find((item) => item.id == req.params.id).comments)
);

// CLIENT REVIEW
app.get("/Review", (req, res) => res.send(ClientReview));

// ------------------------------------------------------------
// AUTH: SIGNUP
// ------------------------------------------------------------
app.post("/signup", async (req, res) => {
  const {
    UserName,
    Password,
    firstName,
    Email,
    Phone,
    Country,
    Town,
    address,
  } = req.body;

  try {
    const exists = await User.findOne({ $or: [{ UserName }, { Email }] });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const hashed = bcrypt.hashSync(Password, 10);

    const user = new User({
      UserName,
      password: hashed,
      firstName,
      Email,
      Phone,
      Country,
      Town,
      address,
    });

    const savedUser = await user.save();
    const token = jwt.sign(
      {
        _id: savedUser._id,
        UserName: savedUser.UserName,
        Email: savedUser.Email,
        role: savedUser.role,
      },
      secretKey
    );

    res.json({ token });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------------------------------------------------
// AUTH: SIGNIN
// ------------------------------------------------------------
app.post("/signin", async (req, res) => {
  const { Email, Password } = req.body;

  try {
    const user = await User.findOne({ Email });
    if (!user) return res.status(401).json({ message: "Invalid Email" });

    const valid = bcrypt.compareSync(Password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid Password" });

    const payload = {
      _id: user._id,
      UserName: user.UserName,
      Email: user.Email,
      role: user.role,
    };
    const token = jwt.sign(payload, secretKey);

    res.json({ token });
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------------------------------------------------
// RESET PASSWORD (send code)
// ------------------------------------------------------------
app.post("/forgot-password", async (req, res) => {
  const { Email } = req.body;

  try {
    const user = await User.findOne({ Email });
    if (!user) return res.status(401).json({ message: "Email Not Found" });

    const code = crypto.randomBytes(3).toString("hex");
    await User.updateOne({ Email }, { verificationCode: code });

    await transporter.sendMail({
      from: "furnipro322@gmail.com",
      to: Email,
      subject: "Password Reset Code",
      html: `<p>Your verification code is: <strong>${code}</strong></p>`,
    });

    res.json({ message: "Verification code sent", code });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------------------------------------------------
// VERIFY CODE
// ------------------------------------------------------------
app.post("/confirmcode", async (req, res) => {
  const { Email, VerificationCode } = req.body;

  try {
    const user = await User.findOne({ Email });
    if (!user) return res.status(401).json({ message: "Invalid email" });

    if (user.verificationCode === VerificationCode)
      return res.json({ message: "Valid verification code" });

    res.status(400).json({ message: "Invalid code" });
  } catch (error) {
    console.error("Confirm code error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------------------------------------------------
// RESET PASSWORD
// ------------------------------------------------------------
app.post("/reset-password", async (req, res) => {
  const { Email, NewPassword } = req.body;

  try {
    const hashed = bcrypt.hashSync(NewPassword, 10);
    await User.updateOne({ Email }, { password: hashed });

    res.json({ message: "Password reset successful" });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------------------------------------------------
// UPDATE PROFILE
// ------------------------------------------------------------
app.post("/update-profile", async (req, res) => {
  const { UserName, Email, firstName, Phone, Country, Town, address } =
    req.body;

  try {
    const user = await User.findOne({ Email });
    if (!user) return res.status(401).json({ message: "Invalid Email" });

    const updates = {
      UserName,
      firstName,
      Email,
      Phone,
      Country,
      Town,
      address,
    };

    await User.updateOne({ Email }, updates);

    const token = jwt.sign(updates, secretKey);

    res.json({ message: "Profile updated successfully", token });
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------------------------------------------------
// CHANGE PASSWORD
// ------------------------------------------------------------
app.post("/changepass", async (req, res) => {
  const { Email, Password } = req.body;

  try {
    const hashed = bcrypt.hashSync(Password, 10);
    await User.updateOne({ Email }, { password: hashed });

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Change pass error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ------------------------------------------------------------
// ORDER ROUTES
// ------------------------------------------------------------
const orderRoutes = require("./routes/orderRoutes");
app.use("/", orderRoutes);

// ------------------------------------------------------------
// ADMIN ROUTES
// ------------------------------------------------------------
app.use("/admin", adminRoutes);

// Dummy users route
app.get("/users", (req, res) => res.status(200).json(users));

// ------------------------------------------------------------
// START SERVER
// ------------------------------------------------------------
const port = process.env.PORT || 5000;
app.listen(port, () =>
  console.log(`🚀 Server running at http://localhost:${port}`)
);
