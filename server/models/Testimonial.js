const { Schema, model } = require('mongoose');
module.exports = model('Testimonial', new Schema({ name: String, role: String, quote: String, rating: { type: Number, default: 5 } }));
