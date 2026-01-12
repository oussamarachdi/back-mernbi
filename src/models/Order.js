const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  orderId: { type: Number, unique: true, index: true },
  userId: { type: Number, index: true },
  orderDate: String, // YYYY-MM-DD
  status: { type: String, index: true },
  subtotal: Number,
  shippingFee: Number,
  discount: Number,
  totalAmount: Number
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);
