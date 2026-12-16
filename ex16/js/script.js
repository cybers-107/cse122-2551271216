const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCounter = document.getElementById("todo-counter");

const tasks = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", completed: true },
    { id: 2, text: "Làm bài tập CSS Grid", completed: false },
    { id: 3, text: "Quay video OBS nộp bài", completed: false }
];

let nextId = 4;

function updateCounter() {
    const remaining = tasks.filter(function (task) {
        return !task.completed;
    }).length;
    todoCounter.textContent = "Còn " + remaining + " việc chưa hoàn thành";
}

function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach(function (task) {
        const item = document.createElement("li");
        item.className = task.completed ? "todo-item completed" : "todo-item";

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "todo-toggle";
        toggleBtn.addEventListener("click", function () {
            task.completed = !task.completed;
            renderTasks();
        });

        const checkBox = document.createElement("span");
        checkBox.className = "todo-check";

        const textSpan = document.createElement("span");
        textSpan.className = "todo-text";
        textSpan.textContent = task.text;

        toggleBtn.appendChild(checkBox);
        toggleBtn.appendChild(textSpan);

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Xoá";
        deleteBtn.addEventListener("click", function () {
            const idx = tasks.findIndex(function (t) {
                return t.id === task.id;
            });
            if (idx !== -1) {
                tasks.splice(idx, 1);
                renderTasks();
            }
        });

        item.appendChild(toggleBtn);
        item.appendChild(deleteBtn);
        todoList.appendChild(item);
    });

    updateCounter();
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const content = todoInput.value.trim();
    if (!content) {
        todoInput.focus();
        return;
    }

    tasks.push({
        id: nextId,
        text: content,
        completed: false
    });
    nextId += 1;
    todoInput.value = "";
    renderTasks();
    todoInput.focus();
});

renderTasks();
