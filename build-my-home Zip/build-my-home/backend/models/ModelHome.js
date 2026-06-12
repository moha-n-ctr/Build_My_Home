const mongoose = require('mongoose');

const ModelHomeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  minSqft: { type: Number, required: true },
  maxSqft: { type: Number, required: true },
  cost: { type: String, required: true },
  quality: { type: String, required: true },
  details: { type: String },
  image: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('ModelHome', ModelHomeSchema);
