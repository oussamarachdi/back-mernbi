const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema({
  categoryId: { type: Number, unique: true, index: true },
  categoryName: String
}, { timestamps: true });

module.exports = mongoose.model("Category", CategorySchema);
