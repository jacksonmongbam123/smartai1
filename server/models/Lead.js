const { Schema, model } = require('mongoose');
module.exports = model('Lead', new Schema({
  email: { type: String, required: true, lowercase: true, trim: true, match: /^\S+@\S+\.\S+$/ },
  plan: String,
  billing: { type: String, enum: ['monthly', 'yearly'], default: 'monthly' },
}, { timestamps: true }));
