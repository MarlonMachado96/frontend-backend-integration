const mongoose = require('mongoose');

const clothingBrandSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    country: { type: String, required: true, trim: true, maxlength: 100 },
    foundedYear: { type: Number, required: true, min: 1000, max: 2100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ClothingBrand', clothingBrandSchema);
