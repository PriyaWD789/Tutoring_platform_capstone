const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  mode: { type: String, default: 'One-on-one' },
  price: { type: Number, default: 0 },
});

module.exports = mongoose.model('Class', classSchema);