const apiKey = "db9bb788c42a442ba1c141816260601";
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const resultArea = document.getElementById('weatherResult');

window.onload = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => getWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
            () => resultArea.innerHTML = "<p>Enter a city to begin</p>"
        );
    }
};

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});

// Allow "Enter" key to search
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});

async function getWeather(query) {
    try {
        resultArea.style.opacity = "0.5";
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}&aqi=yes`);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        resultArea.innerHTML = `<p style="color: #ff6b6b;">${error.message}</p>`;
    } finally {
        resultArea.style.opacity = "1";
    }
}

function displayWeather(data) {
    const { name } = data.location;
    const { temp_c, condition, humidity, wind_kph } = data.current;

    resultArea.innerHTML = `
        <h3>${name.toUpperCase()}</h3>
        <img src="https:${condition.icon}" class="weather-icon">
        <h1>${Math.round(temp_c)}°</h1>
        <p>${condition.text}</p>
        
        <div class="weather-info-extra">
            <div>
                <small>HUMIDITY</small>
                <p>${humidity}%</p>
            </div>
            <div>
                <small>WIND</small>
                <p>${wind_kph} km/h</p>
            </div>
        </div>
    `;
}