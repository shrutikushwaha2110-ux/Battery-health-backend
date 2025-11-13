const mongoose = require('mongoose');

// The telemetry time-series collection is created in server.js.
// This model is a lightweight helper mapping to that collection.

const telemetrySchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  meta: {
    cellId: { type: String, required: true },
    packId: { type: String }
  },
  voltage: { type: Number, required: true },
  temperature: { type: Number, required: true },
  chargeCycles: { type: Number, default: 0 }
}, { timestamps: false, _id: false });

// Note: pass collection name explicitly
module.exports = mongoose.model('Telemetry', telemetrySchema, 'telemetry');
