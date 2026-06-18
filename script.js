// =======================
// ELEMENTS
// =======================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const clearAllBtn = document.getElementById("clearAllBtn");

const themeToggle = document.getElementById("themeToggle");

const attributeInput = document.getElementById("attributeInput");
const showDifferenceBtn = document.getElementById("showDifferenceBtn");
const attributeOutput = document.getElementById("attributeOutput");

// =======================
// STORAGE
// =======================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks = tasks.filter((task) => task && typeof task === "object");

// =======================
// SAVE TASKS
// =======================

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =======================
// COUNTERS
// =======================

function updateCounters() {
  const completed = tasks.filter((task) => task.completed).length;

  totalTasks.textContent = tasks.length;

  completedTasks.textContent = completed;

  remainingTasks.textContent = tasks.length - completed;
}

// =======================
// RENDER TASKS
// =======================

function renderTasks() {
  taskList.innerHTML = "";

  const search = searchInput ? searchInput.value.toLowerCase() : "";

  const selectedCategory = filterCategory ? filterCategory.value : "All";

  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    const title = task.title || "";

    const categoryName = task.category || "General";

    const completed = task.completed || false;

    const matchSearch = title.toLowerCase().includes(search);

    const matchCategory =
      selectedCategory === "All" || selectedCategory === categoryName;

    if (!matchSearch || !matchCategory) {
      return;
    }

    const taskCard = document.createElement("div");

    taskCard.className = "task-item";

    taskCard.dataset.id = task.id;

    taskCard.dataset.status = completed;

    taskCard.dataset.category = categoryName;

    taskCard.innerHTML = `
<div class="task-left">
    <h3 class="task-title ${completed ? "completed" : ""}">
        ${title}
    </h3>

    <span class="task-category">
        ${categoryName}
    </span>
</div>

<div class="task-actions">

    <button
        class="action-btn complete-btn"
        data-action="complete"
        title="${completed ? "Mark Pending" : "Mark Complete"}">
        ${completed ? "↩" : "✓"}
    </button>

    <button
        class="action-btn edit-btn"
        data-action="edit">
        ✎
    </button>

    <button
        class="action-btn delete-btn"
        data-action="delete">
        ✕
    </button>

</div>
`;

    fragment.appendChild(taskCard);
  });

  taskList.appendChild(fragment);

  updateCounters();
}

// =======================
// ADD TASK
// =======================

taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = taskInput.value.trim();

  if (!title) {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: Date.now(),

    title: title,

    category: category.value,

    completed: false,
  };

  tasks.push(task);

  saveTasks();

  renderTasks();

  taskInput.value = "";
});

// =======================
// EVENT DELEGATION
// =======================

taskList.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-action]");

  if (!btn) return;

  const action = btn.dataset.action;

  const card = btn.closest(".task-item");

  const id = Number(card.dataset.id);

  const task = tasks.find((t) => t.id === id);

  if (!task) return;

  if (action === "complete") {
    task.completed = !task.completed;
  }

  if (action === "edit") {
    const updated = prompt("Edit Task", task.title);

    if (updated && updated.trim()) {
      task.title = updated.trim();
    }
  }

  if (action === "delete") {
    tasks = tasks.filter((t) => t.id !== id);
  }

  saveTasks();

  renderTasks();
});

// =======================
// SEARCH
// =======================

if (searchInput) {
  searchInput.addEventListener("input", renderTasks);
}

// =======================
// FILTER
// =======================

if (filterCategory) {
  filterCategory.addEventListener("change", renderTasks);
}

// =======================
// CLEAR ALL
// =======================

if (clearAllBtn) {
  clearAllBtn.addEventListener("click", () => {
    const yes = confirm("Delete all tasks?");

    if (!yes) return;

    tasks = [];

    saveTasks();

    renderTasks();
  });
}

// =======================
// THEME TOGGLE
// =======================

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.body.dataset.theme;

    const next = current === "dark" ? "light" : "dark";

    document.body.dataset.theme = next;

    document.body.setAttribute("data-theme", next);
  });
}

// =======================
// INIT
// =======================

renderTasks();
