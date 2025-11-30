import { ToDoWidget } from './ToDoWidget.js';
import { QuoteWidget } from './QuoteWidget.js';
import { WeatherWidget } from './WeatherWidget.js';
import { NewsWidget } from './NewsWidget.js'; // Добавляем импорт

export class Dashboard {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.widgets = [];

        if (!this.container) {
            throw new Error(`Контейнер с id "${containerId}" не найден`);
        }
    }

    addWidget(widgetType, config = {}) {
        let widget;

        switch(widgetType) {
            case 'todo':
                widget = new ToDoWidget(config);
                break;
            case 'quote':
                widget = new QuoteWidget(config);
                break;
            case 'weather':
                widget = new WeatherWidget(config);
                break;
            case 'news': // Добавляем новый тип виджета
                widget = new NewsWidget(config);
                break;
            default:
                throw new Error(`Неизвестный тип виджета: ${widgetType}`);
        }

        this.widgets.push(widget);
        this.container.appendChild(widget.render());

        return widget.id;
    }

    // ... остальные методы остаются без изменений


    removeWidget(widgetId) {
        const widgetIndex = this.widgets.findIndex(w => w.id === widgetId);

        if (widgetIndex !== -1) {
            const widget = this.widgets[widgetIndex];
            widget.destroy();
            this.widgets.splice(widgetIndex, 1);
            return true;
        }

        return false;
    }

    getWidget(widgetId) {
        return this.widgets.find(w => w.id === widgetId);
    }

    getAllWidgets() {
        return [...this.widgets];
    }

    clear() {
        this.widgets.forEach(widget => widget.destroy());
        this.widgets = [];
    }
}