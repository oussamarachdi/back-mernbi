const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  userId: { type: Number, unique: true, index: true },
  firstName: String,
  lastName: String,
  email: { type: String, index: true },
  regionId: { type: Number, index: true }, // keep numeric for BI joins
  createdAtDate: String // YYYY-MM-DD (simple for export)
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
