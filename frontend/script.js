const API = "http://localhost:5000/tasks";

async function loadTasks() {
  const res = await fetch(API);
  const data = await res.json();

  document.getElementById("taskList").innerHTML =
    data.map(task => `
      <li>
        ${task.title}
        <button onclick="deleteTask(${task.id})">X</button>
      </li>
    `).join("");
}

async function addTask() {
  const input = document.getElementById("taskInput");

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value })
  });

  input.value = "";
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadTasks();
}

loadTasks();