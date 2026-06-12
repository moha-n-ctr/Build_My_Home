const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'company'], default: 'customer' },
  companyName: { type: String } // Only populated for company accounts
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
