const mongoose = require('mongoose');

const batteryCellSchema = new mongoose.Schema({
  cellId: { type: String, required: true, unique: true },
  packId: { type: String },
  installedAt: { type: Date },
  metadata: { type: Object }
}, { timestamps: true });

module.exports = mongoose.model('BatteryCell', batteryCellSchema);
