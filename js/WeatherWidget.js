import { UIComponent } from './UIComponent.js';

export class WeatherWidget extends UIComponent {
    constructor(config = {}) {
        super({
            title: config.title || 'Погода',
            id: config.id
        });

        this.city = config.city || 'Москва';
        this.weatherData = null;

        // Загружаем данные о погоде при создании виджета
        this.loadWeatherData();
    }

    renderContent() {
        const weatherContainer = document.createElement('div');
        weatherContainer.className = 'weather-container';

        if (this.weatherData) {
            weatherContainer.innerHTML = `
                <div class="weather-header">
                    <h4>${this.weatherData.city}</h4>
                </div>
                <div class="weather-main">
                    <div class="temperature">${this.weatherData.temperature}°C</div>
                    <div class="description">${this.weatherData.description}</div>
                </div>
                <div class="weather-details">
                    <div class="detail">
                        <span>Влажность:</span>
                        <span>${this.weatherData.humidity}%</span>
                    </div>
                    <div class="detail">
                        <span>Ветер:</span>
                        <span>${this.weatherData.windSpeed} м/с</span>
                    </div>
                </div>
            `;
        } else {
            weatherContainer.innerHTML = `
                <div class="weather-loading">Загрузка данных о погоде...</div>
            `;
        }

        weatherContainer.innerHTML += `
            <button class="refresh-weather-btn">Обновить погоду</button>
        `;

        this.content.appendChild(weatherContainer);

        // Добавляем обработчик для кнопки обновления
        const refreshBtn = this.content.querySelector('.refresh-weather-btn');
        refreshBtn.addEventListener('click', () => this.loadWeatherData());
    }


    async loadWeatherData() {
    try {
        // Альтернативный погодный API (может требовать ключ)
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=55.7558&longitude=37.6173&current_weather=true`
        );

        if (!response.ok) {
            throw new Error('Ошибка получения данных о погоде');
        }

        const data = await response.json();

        this.weatherData = {
            city: this.city,
            temperature: Math.round(data.current_weather.temperature),
            description: this.getWeatherDescription(data.current_weather.weathercode),
            humidity: 65, // Open-meteo не дает влажность в бесплатной версии
            windSpeed: data.current_weather.windspeed
        };

        this.update();
    } catch (error) {
        console.error('Ошибка при загрузке данных о погоде:', error);
        this.generateFallbackWeatherData();
    }
}

getWeatherDescription(code) {
    const weatherCodes = {
        0: 'Ясно',
        1: 'Преимущественно ясно',
        2: 'Переменная облачность',
        3: 'Пасмурно',
        45: 'Туман',
        48: 'Туман',
        51: 'Легкая морось',
        // ... и т.д.
    };
    return weatherCodes[code] || 'Облачно';
}
}