const apiKey = "34dc56360363edd5cfebcd483aa27b5b";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");
const error = document.getElementById("error");
const loader = document.getElementById("loader");

// Fetch Weather Data
async function getWeather(cityName) {

    if (cityName.trim() === "") {
        error.innerText = "Please enter a city name.";
        return;
    }

    error.innerText = "";
    loader.style.display = "block";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        loader.style.display = "none";

        city.innerText = data.name;
        temp.innerText = `${Math.round(data.main.temp)}°C`;
        humidity.innerText = `${data.main.humidity}%`;
        wind.innerText = `${data.wind.speed} km/h`;
        description.innerText =
            data.weather[0].description.charAt(0).toUpperCase() +
            data.weather[0].description.slice(1);

        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        weatherIcon.style.display = "block";

        // Save last searched city
        localStorage.setItem("lastCity", data.name);

    } catch (err) {

        loader.style.display = "none";

        error.innerText = err.message;

        city.innerText = "City";
        temp.innerText = "--°C";
        humidity.innerText = "--%";
        wind.innerText = "-- km/h";
        description.innerText = "Weather Description";
        weatherIcon.src = "";
        weatherIcon.style.display = "none";
    }
}

// Search button
searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

// Press Enter to search
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value);
    }
});

// Load last searched city
window.onload = () => {

    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {
        cityInput.value = lastCity;
        getWeather(lastCity);
    }

};