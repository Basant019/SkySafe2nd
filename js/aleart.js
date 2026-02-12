// ===== API KEY =====
const apiKey = "85e24fbc730d141f1608cd28e13d5c71";

// ===== GET CITY FROM STORAGE =====
const city = localStorage.getItem("selectedCity");

// ===== CHECK CITY =====
if (!city) {
    alert("No city selected. Please search weather first.");
    window.location.href = "pages/weather.html";
}

// ===== LOAD ALERT AFTER PAGE LOAD =====
window.onload = () => {
    loadAlert();
};

// ===== ALERT FUNCTION =====
async function loadAlert() {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.cod !== 200) {
            alert("Unable to load alert data");
            return;
        }

        const weather = data.weather[0].main;
        const temp = data.main.temp;
        const wind = data.wind.speed;

        let risk = "LOW RISK ✅";
        let advice = "Safe conditions. Enjoy your day!";

        if (weather === "Thunderstorm" || wind > 15) {
            risk = "HIGH RISK 🚨";
            advice = "Avoid travel. Stay indoors.";
        } 
        else if (weather === "Rain") {
            risk = "MODERATE RISK ⚠️";
            advice = "Carry umbrella. Travel carefully.";
        } 
        else if (temp >= 40) {
            risk = "HEAT ALERT 🔥";
            advice = "Avoid sun exposure. Stay hydrated.";
        }

        // ===== UPDATE UI =====
        document.getElementById("riskLevel").innerText = risk;
        document.getElementById("advice").innerText = advice;
        document.getElementById("alertCity").innerText = city;

    } catch (error) {
        console.error(error);
        alert("Error loading alert data");
    }
}
