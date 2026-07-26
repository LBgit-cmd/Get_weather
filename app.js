const apiKey = 'API_КЛЮЧ'; 
const checkBtn = document.getElementById('checkBtn');
const cityInput = document.getElementById('cityInput');
const resultDiv = document.getElementById('result');
const tempDisplay = document.getElementById('tempDisplay');
const adviceDisplay = document.getElementById('adviceDisplay');

checkBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        alert('Будь ласка, введіть назву міста');
    }
});

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=uk`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Місто не знайдено');
        
        const data = await response.json();
        const temp = Math.round(data.main.temp);
        const weatherId = data.weather[0].id; // ID погодних умов (дощ, сніг тощо)
        
        showAdvice(temp, weatherId, data.name);
    } catch (error) {
        alert(error.message);
    }
}

function showAdvice(temp, weatherId, cityName) {
    tempDisplay.textContent = `У місті ${cityName} зараз ${temp}°C`;
    
    let advice = "";
    
    // Перевірка на опади (в OpenWeatherMap коди 200-531 це гроза, мряка, дощ)
    const isRaining = weatherId >= 200 && weatherId <= 531;

    if (temp <= 0) {
        advice = "Холоднеча! Одягай зимову куртку, шапку та рукавиці. 🥶";
    } else if (temp > 0 && temp <= 10) {
        advice = "Досить прохолодно. Знадобиться пальто або тепла осіння куртка. 🧥";
    } else if (temp > 10 && temp <= 18) {
        advice = "Нормально, але свіжо. Худі, светр або легка вітрівка будуть якраз. 🧥";
    } else if (temp > 18 && temp <= 25) {
        advice = "Тепло! Футболка та джинси/шорти — ідеальний вибір. 👕";
    } else {
        advice = "Спека! Одягай щось максимально легке і не забудь кепку. 🥵";
    }

    if (isRaining) {
        advice += " І обов'язково візьми парасольку — надворі дощ! ☔";
    }

    adviceDisplay.textContent = advice;
    resultDiv.classList.remove('hidden');
}