// backend/Api/models/Order.js
const mongoose = require("mongoose");
const { Schema } = mongoose;

const OrderItemSchema = new Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    qty: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true },
    image: { type: String },
    category: { type: String },
  },
  { _id: false }
);

const ShippingAddressSchema = new Schema({
  firstName: String,
  LastName: String,
  Email: String,
  Phone: String,
  Country: String,
  Town: String,
  address: String,
  Code: String,
});

const OrderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [OrderItemSchema],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, default: "Cash" }, // Cash / Credit / Paypal
    shippingAddress: ShippingAddressSchema,
    status: {
      type: String,
      enum: ["Pending", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
