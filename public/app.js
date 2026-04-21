let map = L.map('map', { zoomControl: false }).setView([14.4669, 75.9269], 15);

// ================= MAP LAYERS =================
let normalLayer = L.tileLayer(
  'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  { maxZoom: 22 }
);

let satelliteBase = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  { maxZoom: 22 }
);

let labels = L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}.png',
  { maxZoom: 22 }
);

let satelliteLayer = L.layerGroup([satelliteBase, labels]);
satelliteLayer.addTo(map);

let currentMode = "satellite";

// ================= VARIABLES =================
let markers = {};
let studentMarker = null;
let accuracyCircle = null;
let studentLocation = null;
let lastPositions = {};
let firstFocusDone = false;

// ================= NOTIFICATION =================
function showNotification(message) {
  const box = document.getElementById("notification");
  box.innerText = message;
  box.style.display = "block";

  setTimeout(() => box.style.display = "none", 3000);
}

// ================= STUDENT LOCATION =================
function trackStudentLocation() {
  if (!navigator.geolocation) return;

  navigator.geolocation.watchPosition((position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const accuracy = position.coords.accuracy;

    studentLocation = [lat, lon];

    if (!studentMarker) {
      studentMarker = L.circleMarker(studentLocation, {
        radius: 9,
        fillColor: "blue",
        color: "white",
        weight: 3,
        fillOpacity: 1
      }).addTo(map);
    } else {
      studentMarker.setLatLng(studentLocation);
    }

    if (!accuracyCircle) {
      accuracyCircle = L.circle(studentLocation, {
        radius: accuracy,
        color: "blue",
        fillColor: "blue",
        fillOpacity: 0.15,
        weight: 1
      }).addTo(map);
    } else {
      accuracyCircle.setLatLng(studentLocation);
      accuracyCircle.setRadius(accuracy);
    }

    if (!firstFocusDone) {
      map.flyTo(studentLocation, 18, { animate: true, duration: 1.5 });
      firstFocusDone = true;
    }
  });
}

trackStudentLocation();

// ================= TOGGLE MAP =================
function toggleMap() {
  if (currentMode === "satellite") {
    map.removeLayer(satelliteLayer);
    normalLayer.addTo(map);
    currentMode = "normal";
    showNotification("🗺 Normal mode");
  } else {
    map.removeLayer(normalLayer);
    satelliteLayer.addTo(map);
    currentMode = "satellite";
    showNotification("🌍 Satellite mode");
  }
}

// ================= BUS ICON =================
function createBusIcon(angle) {
  return L.divIcon({
    html: `<div style="transform: rotate(${angle}deg); font-size:22px;">🚌</div>`,
    className: ""
  });
}

function getAngle(lat1, lon1, lat2, lon2) {
  return Math.atan2(lon2 - lon1, lat2 - lat1) * 180 / Math.PI;
}

// ================= FIXED LOAD BUSES =================
async function loadBuses() {
  try {
    const res = await fetch('/locations');
    const data = await res.json();

    const list = document.getElementById("busList");
    list.innerHTML = "";

    for (let bus in data) {

      const lat = data[bus]?.lat;
      const lon = data[bus]?.lon;

      if (!lat || !lon) continue;

      // ================= FIX: SAFE ROUTE EXTRACTION =================
      const route =
        data[bus]?.route ||
        data[bus]?.selectedRoute ||
        data[bus]?.path ||
        data[bus]?.Route ||
        "Route not set";

      let angle = 0;

      if (lastPositions[bus]) {
        angle = getAngle(
          lastPositions[bus].lat,
          lastPositions[bus].lon,
          lat,
          lon
        );
      }

      lastPositions[bus] = { lat, lon };

      if (!markers[bus]) {
        markers[bus] = L.marker([lat, lon], {
          icon: createBusIcon(angle)
        }).addTo(map);
      } else {
        markers[bus].setLatLng([lat, lon]);
        markers[bus].setIcon(createBusIcon(angle));
      }

      markers[bus].bindTooltip(
        `${bus} (${route})`,
        { permanent: true, direction: "top" }
      );

      const div = document.createElement("div");
      div.className = "bus-item";

      // ✅ FINAL FIX: ALWAYS SHOW ROUTE
      div.innerText = `${bus} (${route})`;

      div.onclick = () => {
        showNotification(`🚌 Tracking ${bus}`);

        if (studentLocation) {
          map.fitBounds([
            studentLocation,
            [lat, lon]
          ], { padding: [80, 80] });
        } else {
          map.flyTo([lat, lon], 17);
        }
      };

      list.appendChild(div);
    }
  } catch (err) {
    console.log(err);
    showNotification("⚠ Failed to load buses");
  }
}

setInterval(loadBuses, 2000);

// ================= CONTROLS =================
function zoomIn() { map.zoomIn(); }
function zoomOut() { map.zoomOut(); }

function focusStudent() {
  if (studentLocation) map.flyTo(studentLocation, 18);
}

function moveUp() { map.panBy([0, -100]); }
function moveDown() { map.panBy([0, 100]); }
function moveLeft() { map.panBy([-100, 0]); }
function moveRight() { map.panBy([100, 0]); }