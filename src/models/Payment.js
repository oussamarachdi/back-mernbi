const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  paymentId: { type: Number, unique: true, index: true },
  orderId: { type: Number, index: true },
  paymentDate: String, // YYYY-MM-DD
  paymentMethod: String,
  amount: Number,
  paymentStatus: String
}, { timestamps: true });

module.exports = mongoose.model("Payment", PaymentSchema);
