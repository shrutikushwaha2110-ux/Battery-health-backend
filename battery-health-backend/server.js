const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const telemetryRoutes = require('./routes/telemetry');
const winston = require('winston');

dotenv.config();
require('./config/signingKey')();

const app = express();

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use(bodyParser.json());

// Simple logger using winston
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) => `${timestamp} ${level}: ${message}`)
  ),
  transports: [new winston.transports.Console()]
});
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/telemetry', telemetryRoutes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;

connectDB().then(() => {
  // ensure time-series collection exists
  const mongoose = require('mongoose');
  const db = mongoose.connection.db;
  const collectionName = 'telemetry';
  db.listCollections({ name: collectionName }).toArray((err, items) => {
    if (err) {
      logger.error(err);
      return;
    }
    if (items.length === 0) {
      // Create time-series collection
      db.createCollection(collectionName, {
        timeseries: {
          timeField: 'timestamp',
          metaField: 'meta',
          granularity: 'seconds'
        }
      }, (err) => {
        if (err) logger.error('Failed to create time-series collection:', err);
        else logger.info('Time-series collection created:', collectionName);
      });
    } else {
      logger.info('Time-series collection exists:', collectionName);
    }
  });

  app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
  });
}).catch(err => {
  logger.error('Failed to connect to DB', err);
});
