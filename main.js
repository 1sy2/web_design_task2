import { Dashboard } from './js/Dashboard.js';

document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new Dashboard('dashboard');

    // Существующие обработчики...
    document.getElementById('add-todo').addEventListener('click', () => {
        dashboard.addWidget('todo');
    });

    document.getElementById('add-quote').addEventListener('click', () => {
        dashboard.addWidget('quote');
    });


    document.getElementById('add-weather').addEventListener('click', () => {
        dashboard.addWidget('weather', { city: 'Москва' });
    });

    // Новый обработчик для новостей
    document.getElementById('add-news').addEventListener('click', () => {
        dashboard.addWidget('news');
    });

    // Добавляем виджеты по умолчанию
    setTimeout(() => {
        dashboard.addWidget('todo', {
            title: 'Мои задачи',
            tasks: [
                { text: 'Изучить JavaScript', completed: true },
                { text: 'Создать дашборд', completed: false },
                { text: 'Добавить API интеграции', completed: false }
            ]
        });

        dashboard.addWidget('quote');
        dashboard.addWidget('news'); // Добавляем новости по умолчанию
    }, 100);
});