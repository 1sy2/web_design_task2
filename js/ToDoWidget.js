import { UIComponent } from './UIComponent.js';

export class ToDoWidget extends UIComponent {
    constructor(config = {}) {
        super({
            title: config.title || 'Список задач',
            id: config.id
        });

        this.tasks = config.tasks || [];
    }

    renderContent() {
        // Создаем контейнер для списка задач
        const taskList = document.createElement('ul');
        taskList.className = 'task-list';

        // Добавляем существующие задачи
        this.tasks.forEach((task, index) => {
            const taskItem = this.createTaskItem(task, index);
            taskList.appendChild(taskItem);
        });

        // Создаем форму для добавления новой задачи
        const addForm = document.createElement('div');
        addForm.className = 'add-task-form';
        addForm.innerHTML = `
            <input type="text" class="task-input" placeholder="Новая задача...">
            <button class="add-task-btn">Добавить</button>
        `;

        // Добавляем элементы в контент
        this.content.appendChild(taskList);
        this.content.appendChild(addForm);

        // Добавляем обработчики событий
        this.addTaskListeners();
    }

    createTaskItem(task, index) {
        const taskItem = document.createElement('li');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskItem.innerHTML = `
            <span class="task-text">${task.text}</span>
            <div class="task-controls">
                <button class="complete-btn">${task.completed ? '↶' : '✓'}</button>
                <button class="delete-btn">✕</button>
            </div>
        `;

        // Добавляем обработчики для кнопок
        const completeBtn = taskItem.querySelector('.complete-btn');
        completeBtn.addEventListener('click', () => this.toggleTask(index));

        const deleteBtn = taskItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => this.deleteTask(index));

        return taskItem;
    }

    addTaskListeners() {
        const addBtn = this.content.querySelector('.add-task-btn');
        const taskInput = this.content.querySelector('.task-input');

        const addHandler = () => {
            const text = taskInput.value.trim();
            if (text) {
                this.addTask(text);
                taskInput.value = '';
            }
        };

        addBtn.addEventListener('click', addHandler);

        // Добавляем возможность добавления задачи по Enter
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addHandler();
            }
        });
    }

    addTask(text) {
        const newTask = {
            text,
            completed: false
        };

        this.tasks.push(newTask);
        this.update();
    }

    deleteTask(index) {
        this.tasks.splice(index, 1);
        this.update();
    }

    toggleTask(index) {
        this.tasks[index].completed = !this.tasks[index].completed;
        this.update();
    }
}