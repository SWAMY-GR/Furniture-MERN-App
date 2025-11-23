const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  UserName: String,
  password: String,
  firstName: String,
  Email: String,
  Phone: String,
  Country: String,
  Town: String,
  address: String,
  verificationCode: String,
  role: {
    type: String,
    enum: ["user", "seller", "admin"],
    default: "user",
  },
});

module.exports = mongoose.model("User", userSchema);
