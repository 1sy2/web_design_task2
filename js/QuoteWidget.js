import { UIComponent } from './UIComponent.js';

export class QuoteWidget extends UIComponent {
    constructor(config = {}) {
        super({
            title: config.title || 'Случайная цитата',
            id: config.id
        });

        this.quotes = [
            "Единственный способ сделать великую работу — любить то, что ты делаешь. - Стив Джобс",
            "Инновации отличают лидера от догоняющего. - Стив Джобс",
            "Ваше время ограничено, не тратьте его, живя чужой жизнью. - Стив Джобс",
            "Будьте тем изменением, которое вы хотите видеть в мире. - Махатма Ганди",
            "Успех — это способность идти от failure к failure без потери энтузиазма. - Уинстон Черчилль",
            "Если вы думаете, что слишком малы, чтобы что-то изменить, попробуйте спать с комаром. - Далай-лама",
            "Лучше быть уверенным в хорошем результате, чем надеяться на отличный. - Уоррен Баффет",
            "Единственная настоящая ошибка — это ошибка, из которой мы ничему не научились. - Генри Форд",
            "Не ошибается тот, кто ничего не делает. Не бойтесь ошибаться — бойтесь повторять ошибки. - Теодор Рузвельт",
            "Сложнее всего начать действовать, все остальное зависит только от упорства. - Амелия Эрхарт"
        ];

        this.currentQuote = this.getRandomQuote();
    }

    renderContent() {
        const quoteContainer = document.createElement('div');
        quoteContainer.className = 'quote-container';
        quoteContainer.innerHTML = `
            <p class="quote-text">"${this.currentQuote}"</p>
            <button class="refresh-quote-btn">Обновить цитату</button>
        `;

        this.content.appendChild(quoteContainer);

        // Добавляем обработчик для кнопки обновления
        const refreshBtn = this.content.querySelector('.refresh-quote-btn');
        refreshBtn.addEventListener('click', () => this.refreshQuote());
    }

    getRandomQuote() {
        const randomIndex = Math.floor(Math.random() * this.quotes.length);
        return this.quotes[randomIndex];
    }

    refreshQuote() {
        this.currentQuote = this.getRandomQuote();
        this.update();
    }
}