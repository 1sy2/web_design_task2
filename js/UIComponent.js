export class UIComponent {
    constructor(config = {}) {
        this.id = config.id || `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        this.title = config.title || 'Виджет';
        this.isMinimized = false;
        this.isClosed = false;

        // DOM элементы
        this.element = null;
        this.header = null;
        this.content = null;

        // Слушатели событий
        this.eventListeners = [];
    }

    // Абстрактный метод, должен быть реализован в дочерних классах
    renderContent() {
        throw new Error('Метод renderContent должен быть реализован в дочернем классе');
    }

    render() {
        // Создаем обертку виджета
        this.element = document.createElement('div');
        this.element.className = 'widget';
        this.element.id = this.id;

        // Создаем заголовок виджета
        this.header = document.createElement('div');
        this.header.className = 'widget-header';
        this.header.innerHTML = `
            <h3>${this.title}</h3>
            <div class="widget-controls">
                <button class="minimize-btn">−</button>
                <button class="close-btn">×</button>
            </div>
        `;

        // Создаем контент виджета
        this.content = document.createElement('div');
        this.content.className = 'widget-content';

        // Добавляем элементы в обертку
        this.element.appendChild(this.header);
        this.element.appendChild(this.content);

        // Рендерим контент виджета
        this.renderContent();

        // Добавляем обработчики событий
        this.addEventListeners();

        return this.element;
    }

    addEventListeners() {
        // Обработчик для кнопки сворачивания
        const minimizeBtn = this.header.querySelector('.minimize-btn');
        const minimizeHandler = () => this.toggleMinimize();
        minimizeBtn.addEventListener('click', minimizeHandler);
        this.eventListeners.push({ element: minimizeBtn, type: 'click', handler: minimizeHandler });

        // Обработчик для кнопки закрытия
        const closeBtn = this.header.querySelector('.close-btn');
        const closeHandler = () => this.close();
        closeBtn.addEventListener('click', closeHandler);
        this.eventListeners.push({ element: closeBtn, type: 'click', handler: closeHandler });
    }

    toggleMinimize() {
        this.isMinimized = !this.isMinimized;
        this.content.style.display = this.isMinimized ? 'none' : 'block';
    }

    close() {
        this.isClosed = true;
        this.destroy();
    }

    destroy() {
        // Удаляем все слушатели событий
        this.eventListeners.forEach(({ element, type, handler }) => {
            element.removeEventListener(type, handler);
        });

        // Удаляем элемент из DOM
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }

        this.eventListeners = [];
    }

    // Обновление контента виджета
    update() {
        if (this.content) {
            this.content.innerHTML = '';
            this.renderContent();
        }
    }
}