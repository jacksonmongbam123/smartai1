const { Schema, model } = require('mongoose');
module.exports = model('Plan', new Schema({
  name: String,
  monthly: Number,
  yearly: Number,
  highlight: { type: Boolean, default: false },
  features: [{ label: String, value: String }],
  order: Number,
}));
