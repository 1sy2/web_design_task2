import { UIComponent } from './UIComponent.js';

export class NewsWidget extends UIComponent {
    constructor(config = {}) {
        super({
            title: config.title || 'Последние новости',
            id: config.id
        });

        this.articles = [];
        this.isLoading = true;

        // Загружаем новости при создании
        this.loadNews();
    }

    renderContent() {
        const newsContainer = document.createElement('div');
        newsContainer.className = 'news-container';

        if (this.isLoading) {
            newsContainer.innerHTML = `
                <div class="news-loading">Загрузка новостей...</div>
            `;
        } else if (this.articles.length === 0) {
            newsContainer.innerHTML = `
                <div class="news-error">Не удалось загрузить новости</div>
            `;
        } else {
            // Показываем первые 3 новости
            const newsHTML = this.articles.slice(0, 3).map(article => `
                <div class="news-item">
                    <h4 class="news-title">${article.title}</h4>
                    <p class="news-description">${article.description || 'Описание отсутствует'}</p>
                    <div class="news-meta">
                        <span class="news-source">${article.source.name}</span>
                        <span class="news-date">${new Date(article.publishedAt).toLocaleDateString()}</span>
                    </div>
                </div>
            `).join('');

            newsContainer.innerHTML = newsHTML;
        }

        newsContainer.innerHTML += `
            <button class="refresh-news-btn">Обновить новости</button>
        `;

        this.content.appendChild(newsContainer);

        // Добавляем обработчик
        const refreshBtn = this.content.querySelector('.refresh-news-btn');
        refreshBtn.addEventListener('click', () => this.loadNews());
    }

    async loadNews() {
        try {
            this.isLoading = true;
            this.update();

            // Используем NewsAPI - бесплатный API новостей
            // В реальном проекте нужно получить API ключ на https://newsapi.org
            // Для демонстрации используем тестовые данные

            // Имитация запроса к API с задержкой
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Тестовые данные новостей (в реальном проекте - fetch запрос)
            this.articles = [
                {
                    title: "ИИ помогает в разработке программного обеспечения",
                    description: "Новые инструменты на основе искусственного интеллекта упрощают процесс написания кода.",
                    source: { name: "Tech News" },
                    publishedAt: new Date().toISOString()
                },
                {
                    title: "JavaScript остается самым популярным языком",
                    description: "Согласно последним опросам, JavaScript лидирует среди языков программирования.",
                    source: { name: "Dev Weekly" },
                    publishedAt: new Date(Date.now() - 86400000).toISOString() // Вчера
                },
                {
                    title: "Веб-разработка: тренды 2024",
                    description: "Обзор новых технологий и подходов в веб-разработке.",
                    source: { name: "Web Trends" },
                    publishedAt: new Date(Date.now() - 172800000).toISOString() // 2 дня назад
                },
                {
                    title: "Dark Mode в веб-приложениях",
                    description: "Почему темная тема стала стандартом для современных приложений.",
                    source: { name: "UI/UX Journal" },
                    publishedAt: new Date(Date.now() - 259200000).toISOString() // 3 дня назад
                }
            ];

            this.isLoading = false;
            this.update();

        } catch (error) {
            console.error('Ошибка при загрузке новостей:', error);
            this.isLoading = false;
            this.update();
        }
    }
}