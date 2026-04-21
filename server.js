const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

// Store all buses
let busLocations = {};

// Remove bus after 1 minute offline
const OFFLINE_TIMEOUT = 60 * 1000; // 1 minute

// ================= UPDATE LOCATION =================
app.post('/update-location', (req, res) => {
  const { busId, lat, lon } = req.body;

  if (!busId || lat == null || lon == null) {
    return res.status(400).json({ error: 'Missing data' });
  }

  let speed = 0;
  const now = Date.now();

  if (busLocations[busId]) {
    const prev = busLocations[busId];

    const distance = Math.sqrt(
      Math.pow(lat - prev.lat, 2) +
      Math.pow(lon - prev.lon, 2)
    );

    const time = (now - prev.timestamp) / 1000;

    speed = time > 0
      ? (distance / time) * 111000 * 3.6
      : 0;
  }

  busLocations[busId] = {
    lat,
    lon,
    speed: speed.toFixed(2),
    timestamp: now
  };

  console.log(`✅ Updated Bus ${busId}`);

  res.json({ status: 'ok' });
});

// ================= GET ACTIVE BUSES ONLY =================
app.get('/locations', (req, res) => {
  const now = Date.now();

  // Remove offline buses older than 1 minute
  for (let busId in busLocations) {
    if (now - busLocations[busId].timestamp > OFFLINE_TIMEOUT) {
      delete busLocations[busId];
      console.log(`❌ Removed offline bus: ${busId}`);
    }
  }

  res.json(busLocations);
});

// ================= MANUAL REMOVE =================
app.post('/remove-bus', (req, res) => {
  const { busId } = req.body;

  if (busLocations[busId]) {
    delete busLocations[busId];
    console.log(`❌ Bus manually removed: ${busId}`);
  }

  res.json({ status: 'removed' });
});

app.listen(PORT, () => {
  console.log(`🚍 Server running at http://localhost:${PORT}`);
});