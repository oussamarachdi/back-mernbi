const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  productId: { type: Number, unique: true, index: true },
  productName: String,
  categoryId: { type: Number, index: true },
  cost: Number,
  price: Number,
  isActive: Boolean
}, { timestamps: true });

module.exports = mongoose.model("Product", ProductSchema);
