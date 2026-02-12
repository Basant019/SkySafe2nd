const apiKey = "85e24fbc730d141f1608cd28e13d5c71";

// Get city from localStorage (from your weather page)
const city = localStorage.getItem("selectedCity");

if (!city) {
    alert("Please select a city from Weather page first.");
    window.location.href = "pages/weather.html";
}

document.getElementById("mapCity").innerText = `📍 ${city}`;

let map;

// Load city coordinates
async function loadCityMap() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        const lat = data.coord.lat;
        const lon = data.coord.lon;

        initMap(lat, lon);
    } catch (error) {
        alert("Unable to load map data");
    }
}

// Initialize Map
function initMap(lat, lon) {

    map = L.map("map").setView([lat, lon], 9);

    /* ===== Base Map ===== */
    const baseMap = L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        { attribution: "© OpenStreetMap" }
    ).addTo(map);

    /* ===== Weather Layers ===== */
    const tempLayer = L.tileLayer(
        `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${apiKey}`,
        { opacity: 0.6 }
    );

    const cloudLayer = L.tileLayer(
        `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${apiKey}`,
        { opacity: 0.6 }
    );

    const rainLayer = L.tileLayer(
        `https://tile.openweathermap.org/map/rain_new/{z}/{x}/{y}.png?appid=${apiKey}`,
        { opacity: 0.7 }
    );

    const stormLayer = L.tileLayer(
        `https://tile.openweathermap.org/map/pressure_new/{z}/{x}/{y}.png?appid=${apiKey}`,
        { opacity: 0.6 }
    );

    /* ===== Default Layers ON ===== */
    tempLayer.addTo(map);
    cloudLayer.addTo(map);

    /* ===== Marker ===== */
    L.marker([lat, lon])
        .addTo(map)
        .bindPopup(`<b>${city}</b><br>Live Weather View`)
        .openPopup();

    /* ===== Layer Control ===== */
    const overlayMaps = {
        "🌡️ Temperature": tempLayer,
        "☁️ Clouds": cloudLayer,
        "🌧️ Rain": rainLayer,
        "⛈️ Storm / Pressure": stormLayer
    };

    L.control.layers(null, overlayMaps, {
        collapsed: false
    }).addTo(map);
}

loadCityMap();
