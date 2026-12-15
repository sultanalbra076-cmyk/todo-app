const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const filterButtons = document.querySelectorAll(".filter-button");
let currentFilter = "all";
const storagekey = "todo-app-tasks";


let tasks = JSON.parse(localStorage.getItem(storagekey) || "[]");

function saveTasks(){
    localStorage.setItem(storagekey, JSON.stringify(tasks));

}
function renderTasks() {
taskList.replaceChildren();

tasks.forEach(function (task, index) {
    if (currentFilter === "active" && task.completed) return;
    if (currentFilter === "completed" && !task.completed) return;

    const item = document.createElement("li");
    item.className = "task-item";

    if (task.completed) {
    item.classList.add("completed");
    }

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.name;

    const details = document.createElement("small");
details.className = "task-details";

const priorityNames = {
    low: "منخفضة",
    medium: "متوسطة",
    high: "عالية"
};

const priorityText = priorityNames[task.priority] || "متوسطة";
const dateText = task.date ? " | الموعد: " + task.date : "";

details.textContent = "الأولوية: " + priorityText + dateText;

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.className = "complete-button";
    completeButton.textContent = task.completed ? "تراجع" : "تمت";
    completeButton.addEventListener("click", function () {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "حذف";
    deleteButton.addEventListener("click", function () {
    tasks = tasks.filter(function (_, taskIndex) { 
        return taskIndex !== index;
    });
    saveTasks();
    renderTasks();
    });

    item.append(text, details, completeButton, deleteButton);
    taskList.appendChild(item);
});
}
filterButtons.forEach(function (button) {
button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(function (filterButton) {
    filterButton.classList.remove("active");
    });

    button.classList.add("active");
    renderTasks();
});
});

form.addEventListener("submit", function (event) {
event.preventDefault();

const taskName = input.value.trim();
const taskPriority = document.getElementById("task-priority").value;
const taskDate = document.getElementById("task-date").value;

if (taskName === "") return;

tasks.push({ name: taskName, completed: false, priority: taskPriority, date: taskDate });
saveTasks();
renderTasks();
input.value = "";
document.getElementById("task-priority").value = "medium";
document.getElementById("task-date").value = "";
});

renderTasks();