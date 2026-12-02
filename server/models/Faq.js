const { Schema, model } = require('mongoose');
module.exports = model('Faq', new Schema({ question: String, answer: String, order: Number }));
