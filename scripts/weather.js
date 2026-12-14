const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const errorMessage = document.getElementById("errorMessage");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const wind = document.getElementById("wind");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

  const city = cityInput.value.trim();

  errorMessage.textContent = "";

  weatherCard.hidden = true;

  if (city === "") {

    errorMessage.textContent =
      "Моля въведете име на град.";

    return;
  }

  try {

    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {

      throw new Error(
        "Градът не беше намерен."
      );
    }

    const latitude =
      geoData.results[0].latitude;

    const longitude =
      geoData.results[0].longitude;

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`
    );

    const weatherData =
      await weatherResponse.json();

    showWeather(
      city,
      weatherData.current.temperature_2m,
      weatherData.current.wind_speed_10m
    );

  } catch (error) {

    errorMessage.textContent =
      error.message;
  }
}

function showWeather(
  city,
  temp,
  windSpeed
) {

  cityName.textContent = city;

  temperature.textContent =
    temp + " °C";

  wind.textContent =
    windSpeed + " km/h";

  weatherCard.hidden = false;
}