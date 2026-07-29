import { getStoredTasks, saveTasks } from './storage.js';

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

let tasks = getStoredTasks();

function render() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        if (task.completed) li.style.textDecoration = 'line-through';

        li.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks(tasks);
            render();
        });

        taskList.appendChild(li);
    });
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({ text, completed: false });
    saveTasks(tasks);
    render();
    taskInput.value = '';
});

// Initial render on load
render();