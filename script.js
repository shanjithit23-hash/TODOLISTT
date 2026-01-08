const taskText = document.getElementById("taskText");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filters button");
const priorityButtons = document.querySelectorAll(".priority-picker button");

const sortBtn = document.getElementById("sortBtn");
const sortMenu = document.getElementById("sortMenu");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
let selectedPriority = "low";
let currentSort = null;

/* PRIORITY */

priorityButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        priorityButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedPriority = btn.dataset.value;
    });
});

/* ADD TASK */

addTaskBtn.addEventListener("click", () => {
    if (!taskText.value.trim()) return;

    tasks.push({
        id: Date.now(),
        text: taskText.value,
        date: taskDate.value,
        time: taskTime.value,
        priority: selectedPriority,
        completed: false
    });

    taskText.value = "";
    taskDate.value = "";
    taskTime.value = "";

    saveAndRender();
});

/* FILTER */

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

/* SORT MENU */

sortBtn.addEventListener("click", () => {
    sortMenu.style.display = sortMenu.style.display === "block" ? "none" : "block";
});

sortMenu.querySelectorAll("div").forEach(option => {
    option.addEventListener("click", () => {
        currentSort = option.dataset.sort;
        sortMenu.style.display = "none";
        renderTasks();
    });
});

/* CORE */

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    let filtered = tasks.filter(task => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    });

    if (currentSort === "date") {
        filtered.sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    }

    if (currentSort === "time") {
        filtered.sort((a, b) => (a.time || "").localeCompare(b.time || ""));
    }

    if (currentSort === "priority") {
        const order = { high: 1, medium: 2, low: 3 };
        filtered.sort((a, b) => order[a.priority] - order[b.priority]);
    }

    taskList.innerHTML = "";

    filtered.forEach(task => {
        const li = document.createElement("li");
        li.className = `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? "checked" : ""}>
            <div class="info">
                <strong>${task.text}</strong><br>
                <small>${task.date || ""} ${task.time || ""}</small><br>
                <span class="priority ${task.priority}">
                    ${task.priority.toUpperCase()}
                </span>
            </div>
            <button class="edit">✏️</button>
            <button class="delete">🗑️</button>
        `;

        li.querySelector("input").addEventListener("change", () => {
            task.completed = !task.completed;
            saveAndRender();
        });

        li.querySelector(".delete").addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveAndRender();
        });

        li.querySelector(".edit").addEventListener("click", () => {
            const txt = prompt("Edit task", task.text);
            if (txt) {
                task.text = txt;
                saveAndRender();
            }
        });

        taskList.appendChild(li);
    });
}

renderTasks();