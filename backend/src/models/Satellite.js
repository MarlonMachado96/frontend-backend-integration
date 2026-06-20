const mongoose = require('mongoose');

const CATEGORIES = [
  'communication',
  'navigation',
  'earth_observation',
  'science',
  'military',
];

const satelliteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    noradId: { type: Number, required: true, unique: true },
    category: {
      type: String,
      required: true,
      enum: CATEGORIES,
    },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    operator: { type: String, trim: true, maxlength: 100, default: '' },
    tleLine1: { type: String, required: true, trim: true, maxlength: 70 },
    tleLine2: { type: String, required: true, trim: true, maxlength: 70 },
    latitude: { type: Number, required: true, min: -90, max: 90 },
    longitude: { type: Number, required: true, min: -180, max: 180 },
    altitude: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      required: true,
      enum: ['active', 'inactive', 'decommissioned'],
      default: 'active',
    },
  },
  { timestamps: true }
);

satelliteSchema.index({ category: 1 });

module.exports = mongoose.model('Satellite', satelliteSchema);
module.exports.CATEGORIES = CATEGORIES;
