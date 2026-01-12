const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema({
  orderItemId: { type: Number, unique: true, index: true },
  orderId: { type: Number, index: true },
  productId: { type: Number, index: true },
  quantity: Number,
  unitPrice: Number,
  unitCost: Number,
  lineRevenue: Number,
  lineProfit: Number
}, { timestamps: true });

module.exports = mongoose.model("OrderItem", OrderItemSchema);
