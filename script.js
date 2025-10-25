const API_KEY = '93b6003290d493e00bf700796ef426d7';
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const weatherDisplay = document.getElementById('weatherDisplay');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const weatherIcon = document.getElementById('weatherIcon');
const weatherApp = document.getElementById('weatherApp');

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError('Please enter a city name!');
    return;
  }
  fetchWeather(city);
});

cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchBtn.click();
});

function fetchWeather(city) {
  weatherDisplay.classList.add('hidden');
  errorDiv.classList.add('hidden');
  loading.classList.remove('hidden');

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`)
    .then(res => {
      if (!res.ok) throw new Error('City not found. Please check spelling!');
      return res.json();
    })
    .then(data => {
      loading.classList.add('hidden');
      displayWeather(data);
      changeBackground(data.weather[0].main);
    })
    .catch(err => {
      loading.classList.add('hidden');
      showError(err.message);
    });
}

function displayWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = `Temperature: ${data.main.temp}°C`;
  condition.textContent = `Condition: ${data.weather[0].description}`;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  wind.textContent = `Wind: ${data.wind.speed} m/s`;
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherDisplay.classList.remove('hidden');
}

function showError(msg) {
  errorDiv.textContent = msg;
  errorDiv.classList.remove('hidden');
}

// Change background color based on weather
function changeBackground(condition) {
  let bg;
  switch(condition.toLowerCase()) {
    case 'clear':
      bg = 'linear-gradient(135deg, #fddb92, #d1fdff)';
      break;
    case 'clouds':
      bg = 'linear-gradient(135deg, #bdc3c7, #2c3e50)';
      break;
    case 'rain':
    case 'drizzle':
      bg = 'linear-gradient(135deg, #74ebd5, #ACB6E5)';
      break;
    case 'thunderstorm':
      bg = 'linear-gradient(135deg, #141E30, #243B55)';
      break;
    case 'snow':
      bg = 'linear-gradient(135deg, #e0eafc, #cfdef3)';
      break;
    default:
      bg = 'linear-gradient(135deg, #89f7fe, #66a6ff)';
  }
  document.body.style.background = bg;
}
