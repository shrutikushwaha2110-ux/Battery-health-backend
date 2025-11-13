const mongoose = require('mongoose');
const BatteryCell = require('../models/BatteryCell');
const anomalyDetector = require('../utils/anomalyDetector');

exports.ingest = async (req, res) => {
  try {
    const { cellId, packId, voltage, temperature, chargeCycles, timestamp } = req.body;

    // Ensure cell exists (optional)
    let cell = await BatteryCell.findOne({ cellId });
    if (!cell) {
      cell = new BatteryCell({ cellId, packId });
      await cell.save();
    }

    const doc = {
      timestamp: timestamp ? new Date(timestamp) : new Date(),
      meta: { cellId, packId },
      voltage,
      temperature,
      chargeCycles: chargeCycles || 0
    };

    // Insert directly into time-series collection
    await mongoose.connection.db.collection('telemetry').insertOne(doc);

    // Run anomaly detection (synchronous simple check)
    const anomalies = anomalyDetector.check(doc);
    const response = { success: true };
    if (anomalies.length) response.anomalies = anomalies;

    return res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getByCell = async (req, res) => {
  try {
    const { cellId } = req.params;
    const { limit = 100, start, end } = req.query;
    const query = { 'meta.cellId': cellId };
    if (start || end) query.timestamp = {};
    if (start) query.timestamp.$gte = new Date(start);
    if (end) query.timestamp.$lte = new Date(end);

    const cursor = mongoose.connection.db.collection('telemetry')
      .find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));

    const docs = await cursor.toArray();
    res.json({ count: docs.length, data: docs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.trends = async (req, res) => {
  try {
    const { cellId } = req.params;
    const { interval = 'minute', start, end } = req.query;

    // bucketSize in seconds
    const bucketSeconds = interval === 'hour' ? 3600 : 60;
    const match = { 'meta.cellId': cellId };
    if (start || end) match.timestamp = {};
    if (start) match.timestamp.$gte = new Date(start);
    if (end) match.timestamp.$lte = new Date(end);

    const pipeline = [
      { $match: match },
      {
        $project: {
          voltage: 1,
          temperature: 1,
          timestamp: 1,
          bucket: {
            $floor: {
              $divide: [
                { $toLong: { $toDate: '$timestamp' } },
                bucketSeconds * 1000
              ]
            }
          }
        }
      },
      {
        $group: {
          _id: '$bucket',
          avgVoltage: { $avg: '$voltage' },
          avgTemp: { $avg: '$temperature' },
          minVoltage: { $min: '$voltage' },
          maxVoltage: { $max: '$voltage' },
          count: { $sum: 1 },
          ts: { $min: '$timestamp' }
        }
      },
      { $sort: { ts: 1 } }
    ];

    const agg = await mongoose.connection.db.collection('telemetry').aggregate(pipeline).toArray();
    res.json({ data: agg });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.recentAnomalies = async (req, res) => {
  try {
    const { cellId } = req.params;
    const { since = 24 } = req.query; // hours
    const sinceDate = new Date(Date.now() - parseInt(since) * 3600 * 1000);
    const cursor = mongoose.connection.db.collection('telemetry')
      .find({ 'meta.cellId': cellId, timestamp: { $gte: sinceDate } })
      .sort({ timestamp: -1 })
      .limit(100);
    const docs = await cursor.toArray();

    // Run anomaly detector over recent docs
    const anomalies = [];
    docs.forEach(d => {
      const found = anomalyDetector.check(d);
      if (found.length) anomalies.push({ timestamp: d.timestamp, anomalies: found });
    });

    res.json({ anomalies });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
