const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { telemetryValidator } = require('../middleware/validate');
const telemetryController = require('../controllers/telemetryController');

// Ingest telemetry
router.post('/', auth, telemetryValidator, telemetryController.ingest);

// Retrieve raw telemetry for a cell (paginated)
router.get('/cell/:cellId', auth, telemetryController.getByCell);

// Aggregated trends: avg per minute/hour for a time range
router.get('/trends/:cellId', auth, telemetryController.trends);

// Anomaly query: recent anomalies for a cell
router.get('/anomalies/:cellId', auth, telemetryController.recentAnomalies);

module.exports = router;
