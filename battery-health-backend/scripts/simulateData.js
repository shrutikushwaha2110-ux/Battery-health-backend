// Simple simulator which posts telemetry to the API using fetch.
// Requires node >=18 for global fetch or node-fetch (we included node-fetch).
const dotenv = require('dotenv');
dotenv.config();
const fetch = global.fetch || require('node-fetch');

(async () => {
  const API = process.env.SIM_API || `http://localhost:${process.env.PORT||4000}/api/telemetry`;
  const token = process.env.SIM_TOKEN || null; // set by creating a user and using /api/auth/login

  const cellId = process.env.SIM_CELL || 'cell-001';

  const send = async () => {
    const payload = {
      cellId,
      packId: 'pack-1',
      voltage: parseFloat((Math.random() * 1.2 + 3.3).toFixed(3)), // 3.3 - 4.5
      temperature: parseFloat((Math.random() * 40 + 10).toFixed(2)), // 10 - 50
      chargeCycles: Math.floor(Math.random() * 200)
    };

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      console.log(new Date().toISOString(), payload, '->', json);
    } catch (err) {
      console.error('Simulator error', err.message);
    }
  };

  console.log('Starting simulator... posting to', API);
  setInterval(send, 3000);
})();
