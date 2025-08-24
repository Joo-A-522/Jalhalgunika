let tasks = JSON.parse(localStorage.getItem("tasks")) || {};
let currentDate = new Date().toISOString().slice(0, 10);

function startApp() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("app").style.display = "block";
  document.getElementById("datePicker").value = currentDate;
  renderTasks();
}

function changeDate() {
  const dateInput = document.getElementById("datePicker");
  currentDate = dateInput.value;
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  if (!tasks[currentDate]) tasks[currentDate] = [];

  tasks[currentDate].forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    li.innerHTML = `
      <span onclick="toggleTask(${index})">${task.text}</span>
      <small> (${task.memo || ""})</small>
      <button onclick="deleteTask(${index})">삭제</button>
    `;

    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const memo = document.getElementById("memoInput");
  if (input.value.trim() === "") return;

  if (!tasks[currentDate]) tasks[currentDate] = [];

  tasks[currentDate].push({ text: input.value, memo: memo.value, done: false });
  input.value = "";
  memo.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[currentDate][index].done = !tasks[currentDate][index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks[currentDate].splice(index, 1);
  renderTasks();
}