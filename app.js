const STORAGE_KEY = "tasknest.tasks";

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");
const emptyMessage = document.querySelector("#empty-message");
const clearButton = document.querySelector("#clear-completed");
const filterButtons = document.querySelectorAll(".filter");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    // Ignore malformed data rather than letting it break the app.
    if (!Array.isArray(saved)) return [];
    return saved.filter(task =>
      task &&
      typeof task.id === "string" &&
      typeof task.text === "string" &&
      typeof task.done === "boolean"
    );
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // The app remains usable if browser storage is unavailable.
    console.warn("Tasks could not be saved in this browser.");
  }
}

function renderTasks() {
  list.replaceChildren();

  const visibleTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  for (const task of visibleTasks) {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;
    item.dataset.id = task.id;

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const toggle = document.createElement("button");
    toggle.className = "toggle-button";
    toggle.type = "button";
    toggle.dataset.action = "toggle";
    toggle.textContent = task.done ? "Undo" : "Done";
    toggle.setAttribute("aria-label", `${task.done ? "Mark active" : "Complete"}: ${task.text}`);

    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.dataset.action = "delete";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete: ${task.text}`);

    item.append(text, toggle, remove);
    list.append(item);
  }

  const remaining = tasks.filter(task => !task.done).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  emptyMessage.hidden = visibleTasks.length > 0;
  clearButton.hidden = !tasks.some(task => task.done);
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  tasks.push({
    id: crypto.randomUUID(),
    text,
    done: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
  input.focus();
});

list.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const item = button.closest(".task-item");
  const task = tasks.find(entry => entry.id === item.dataset.id);
  if (!task) return;

  if (button.dataset.action === "toggle") {
    task.done = !task.done;
  } else if (button.dataset.action === "delete") {
    tasks = tasks.filter(entry => entry.id !== task.id);
  }

  saveTasks();
  renderTasks();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(filter => {
      const isActive = filter === button;
      filter.classList.toggle("active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });

    renderTasks();
  });
});

clearButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});

renderTasks();
