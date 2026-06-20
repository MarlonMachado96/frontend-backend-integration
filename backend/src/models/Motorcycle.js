const mongoose = require('mongoose');

const motorcycleSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true, trim: true, maxlength: 100 },
    model: { type: String, required: true, trim: true, maxlength: 100 },
    engineCapacity: { type: Number, required: true, min: 50, max: 2500 },
    year: { type: Number, required: true, min: 1885, max: 2100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Motorcycle', motorcycleSchema);
