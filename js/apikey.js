const apiKey = "85e24fbc730d141f1608cd28e13d5c71";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        showAlert("Please enter a city name", "danger");
        return;
    }

    localStorage.setItem("selectedCity", city);

    const url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            showAlert("City not found!", "danger");
            return;
        }

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText = data.main.temp + "°C";
        document.getElementById("description").innerText = data.weather[0].main;

        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = (data.wind.speed * 3.6).toFixed(1) + " km/h";
        document.getElementById("pressure").innerText = data.main.pressure + " hPa";
        document.getElementById("visibility").innerText = (data.visibility / 1000) + " km";

        showAlert("Weather loaded successfully ✅", "success");

        setWeatherIcon(data.weather[0].main);
        showAdvice(data);
        autoAlert(data);

    } catch (error) {
        showAlert("Error loading weather", "danger");
    }
}

function showAlert(message, type) {
    const alertBox = document.getElementById("alertBox");
    alertBox.className = `alert alert-${type}`;
    alertBox.innerText = message;
    alertBox.classList.remove("d-none");
}

function setWeatherIcon(condition) {
    const icon = document.getElementById("weatherIcon");
    const icons = {
        clear: "☀️",
        clouds: "☁️",
        rain: "🌧",
        thunderstorm: "⛈",
        snow: "❄️",
        mist: "🌫"
    };

    for (let key in icons) {
        if (condition.toLowerCase().includes(key)) {
            icon.innerText = icons[key];
            return;
        }
    }
    icon.innerText = "🌍";
}

function showAdvice(data) {
    const adviceBox = document.getElementById("adviceBox");
    let advice = "Weather looks good 😊";

    if (data.weather[0].main.toLowerCase().includes("rain")) {
        advice = "🌧 Carry an umbrella";
    } else if (data.main.temp > 38) {
        advice = "🔥 Avoid afternoon sun, stay hydrated";
    } else if (data.visibility < 3000) {
        advice = "🌫 Low visibility, drive carefully";
    }

    adviceBox.innerText = advice;
    adviceBox.classList.remove("d-none");
}

function autoAlert(data) {
    if (data.weather[0].main.toLowerCase().includes("storm")) {
        showAlert("⚠ Storm Warning!", "danger");
    }
}
