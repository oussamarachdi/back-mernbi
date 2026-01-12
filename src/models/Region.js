const mongoose = require("mongoose");

const RegionSchema = new mongoose.Schema({
  regionId: { type: Number, unique: true, index: true },
  regionName: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Region", RegionSchema);
