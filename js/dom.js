import { format } from 'date-fns'; // Importing from node_modules!

export function renderWeatherData(data) {
    // 1. Grab all the display elements from our template
    const weatherCard = document.getElementById('weather-card');
    const errorMessage = document.getElementById('error-message');
    const cityNameEl = document.getElementById('city-name');
    const dateEl = document.getElementById('current-date');
    const tempEl = document.getElementById('temperature');
    const conditionEl = document.getElementById('weather-condition');
    const humidityEl = document.getElementById('humidity-val');
    const windEl = document.getElementById('wind-val');

    // 2. Hide the error message box if it was showing before
    errorMessage.classList.add('hidden');

    // 3. Inject the weather data into the fields
    cityNameEl.textContent = `${data.city_name}, ${data.country}`;
    dateEl.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    tempEl.textContent = data.temp;
    conditionEl.textContent = data.condition;
    humidityEl.textContent = `${data.humidity}%`;
    windEl.textContent = `${data.windspeed} km/h`;

    // 4. Crucial step: Reveal the card by removing the hidden class!
    weatherCard.classList.remove('hidden');
}

export function showErrorMessage() {
    const weatherCard = document.getElementById('weather-card');
    const errorMessage = document.getElementById('error-message');

    // Hide the weather card and reveal the error banner
    weatherCard.classList.add('hidden');
    errorMessage.classList.remove('hidden');
}