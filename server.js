const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let busLocations = {};
const OFFLINE_TIMEOUT = 60 * 1000;

app.post('/update-location', (req, res) => {
  const { busId, lat, lon, route } = req.body;

  console.log(`📡 Received: busId=${busId}, lat=${lat}, lon=${lon}, route=${route}`);

  if (!busId || lat == null || lon == null) {
    return res.status(400).json({ error: 'Missing data' });
  }

  let speed = 0;
  const now = Date.now();

  if (busLocations[busId]) {
    const prev = busLocations[busId];
    const distance = Math.sqrt(
      Math.pow(lat - prev.lat, 2) + Math.pow(lon - prev.lon, 2)
    );
    const time = (now - prev.timestamp) / 1000;
    speed = time > 0 ? (distance / time) * 111000 * 3.6 : 0;
  }

  busLocations[busId] = {
    lat,
    lon,
    route: route || 'Route not set',   // ← FIX: save route
    speed: speed.toFixed(2),
    timestamp: now
  };

  console.log(`✅ Saved Bus ${busId}:`, busLocations[busId]);
  res.json({ status: 'ok' });
});

app.get('/locations', (req, res) => {
  const now = Date.now();
  for (let busId in busLocations) {
    if (now - busLocations[busId].timestamp > OFFLINE_TIMEOUT) {
      delete busLocations[busId];
      console.log(`❌ Removed offline bus: ${busId}`);
    }
  }
  console.log(`📍 Active buses:`, Object.keys(busLocations));
  res.json(busLocations);
});

app.post('/remove-bus', (req, res) => {
  const { busId } = req.body;
  if (busLocations[busId]) {
    delete busLocations[busId];
    console.log(`❌ Bus removed: ${busId}`);
  }
  res.json({ status: 'removed' });
});

app.listen(PORT, () => {
  console.log(`🚍 Server running at http://localhost:${PORT}`);
});