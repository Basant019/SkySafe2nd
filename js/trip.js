const apiKey = "85e24fbc730d141f1608cd28e13d5c71";

// City from weather page
const city = localStorage.getItem("selectedCity");

if (!city) {
    alert("Please select a city from Weather page first.");
    window.location.href = "pages/weather.html";
}

// Auto-fill destination
document.getElementById("destination").value = city;

// Map init
const map = L.map('map').setView([20, 78], 5);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

let routeControl;

// ================= WEATHER + ROUTE =================
async function planTripAndRoute() {
    await planTrip();
    showRoute();
}

// ================= WEATHER LOGIC =================
async function planTrip() {
    const tripDate = document.getElementById("tripDate").value;
    const resultBox = document.getElementById("tripResult");
    const bestTimeBox = document.getElementById("bestTime");

    if (!tripDate) {
        alert("Select travel date");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    const selectedDate = new Date(tripDate).toDateString();
    const dayForecasts = data.list.filter(item =>
        new Date(item.dt_txt).toDateString() === selectedDate
    );

    resultBox.classList.remove("d-none");

    if (dayForecasts.length === 0) {
        resultBox.className = "alert alert-warning";
        resultBox.innerText = "Forecast available only for next 5 days";
        return;
    }

    let bestSlot = dayForecasts[0];
    dayForecasts.forEach(item => {
        if (item.weather[0].main === "Clear") bestSlot = item;
    });

    const condition = bestSlot.weather[0].main.toLowerCase();
    const temp = bestSlot.main.temp;

    if (condition.includes("storm")) {
        resultBox.className = "alert alert-danger";
        resultBox.innerText = "❌ Travel Not Recommended";
    } else if (condition.includes("rain") || temp > 38) {
        resultBox.className = "alert alert-warning";
        resultBox.innerText = "⚠️ Travel With Caution";
    } else {
        resultBox.className = "alert alert-success";
        resultBox.innerText = "✅ Safe to Travel";
    }

    bestTimeBox.innerHTML = `Best Time: ${bestSlot.dt_txt}`;
    showSafetyScore(condition, temp);
}

// ================= ROUTE (Google Maps Style) =================
async function showRoute() {
    const start = document.getElementById("startLocation").value;
    if (!start) {
        alert("Enter start location");
        return;
    }

    const startGeo = await geocodeCity(start);
    const destGeo = await geocodeCity(city);

    if (routeControl) map.removeControl(routeControl);

    routeControl = L.Routing.control({
        waypoints: [
            L.latLng(startGeo.lat, startGeo.lon),
            L.latLng(destGeo.lat, destGeo.lon)
        ],
        addWaypoints: false,
        show: false
    }).addTo(map);
}

// ================= UTILITIES =================
async function geocodeCity(name) {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${name}&limit=1&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();
    return { lat: data[0].lat, lon: data[0].lon };
}

function showSafetyScore(condition, temp) {
    let score = 100;
    if (condition.includes("storm")) score -= 50;
    if (condition.includes("rain")) score -= 25;
    if (temp > 38) score -= 20;
    document.getElementById("safetyScore").innerHTML = `🛡 Safety Score: ${score}%`;
}
