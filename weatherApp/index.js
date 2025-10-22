const apiKey = "08ec45f35655d77a1179023a91dc74d5";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    alert("Please enter a city name!");
    return;
  }
  getWeather(city);
});
async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found!");

    const data = await response.json();
    updateUI(data);
  } catch(error) {
    alert(error.message);
  }
}

function updateUI(data) {
  cityName.textContent = `${data.name},${data.sys.country}`;
  temperature.textContent = `${Math.round(data.main.temp)}°c`;
  description.textContent = data.weather[0].description;
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${data.wind.speed}km/h`;

  const weatherType = data.weather[0].main.toLowerCase();

  //change icon dynamically
  switch (weatherType) {
    case "clear":
      weatherIcon.className = "fa-solid fa-sun";
      break;
    case "clouds":
      weatherIcon.className = "fa-solid fa-cloud";
      break;
    case "rain":
      weatherIcon.className = "fa-solid fa-cloud-showers-heavy";
      break;
    case "drizzle":
      weatherIcon.className = "fa-solid fa-cloud-rain";
      break;
    case "thunderstrom":
      weatherIcon.className = "fa-solid fa-bolt";
      break;
    case "snow":
      weatherIcon.className = "fa-solid fa-snowflake";
      break;
    case "mist":
    case "fog":
      weatherIcon.className = "fa-solid fa-smog";
      break;
    default:
      weatherIcon.className = "fa-solid fa-cloud-sun";
  }
}
