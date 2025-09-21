
interface Task {
  text: string;
  date: string;
  completed: boolean;
}


const ta= document.getElementById("task-text") as HTMLInputElement;
const t = document.getElementById("task-date") as HTMLInputElement;
const addTas = document.getElementById("add-task") as HTMLButtonElement;
const taskLi = document.getElementById("task-list") as HTMLUListElement;
const themeTogg = document.getElementById("theme-toggle") as HTMLButtonElement;

// Load data from localStorage
let task: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");
let darkMod: boolean = JSON.parse(localStorage.getItem("darkMode") || "false");

// Save tasks
function saveTask(): void {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTask(): void {
  taskLi.innerHTML = "";
  tasks.forEach((task: Task, index: number) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
      <div>
        <span onclick="toggleTask(${index})">${task.text}</span>
        ${task.date ? `<small>Due: ${task.date}</small>` : ""}
      </div>
      <div>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;
    taskLi.appendChild(li);
  });
}


function add(): void {
  const text: string = ta.value.trim();
  const date: string = ta.value;

  if (!text) {
    alert("Please enter a task!");
    return;
  }

  tasks.push({ text, date, completed: false });
  saveTasks();
  renderTasks();
  ta.value = "";
  ta.value = "";
}

addTas.addEventListener("click", addTask);
ta.addEventListener("keypress", (e: KeyboardEvent) => {
  if (e.key === "Enter") addTask();
});

function toggleTas(index: number): void {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}


function deleteTas(index: number): void {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Theme toggle
function applyThem(): void {
  if (darkMode) {
    document.body.classList.add("dark");
    themeTogg.textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    themeTogg.textContent = "🌙";
  }
}

themeTogg.addEventListener("click", () => {
  darkMode = !darkMode;
  localStorage.setItem("darkMode", JSON.stringify(darkMode));
  applyTheme();
});


applyTheme();
renderTasks();

(window as any).toggleTask = toggleTask;
(window as any).deleteTask = deleteTask;


