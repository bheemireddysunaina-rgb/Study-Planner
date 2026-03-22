let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  let subject = document.getElementById("subject").value;
  let task = document.getElementById("task").value;
  let date = document.getElementById("date").value;

  if (!subject || !task || !date) return;

  let newTask = {
    subject,
    task,
    date,
    done: false
  };

  tasks.push(newTask);
  saveAndDisplay();
}

function saveAndDisplay() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
  updateProgress();
}

function displayTasks() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  tasks.forEach((t, index) => {
    let div = document.createElement("div");
    div.className = "card";

    if (t.done) div.classList.add("done");

    div.innerHTML = `
      <h3>${t.subject}</h3>
      <p>${t.task}</p>
      <small>${t.date}</small><br><br>
      <button onclick="markDone(${index})">✔️</button>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    list.appendChild(div);

    // 🔔 Reminder
    let today = new Date().toISOString().split("T")[0];
    if (t.date === today && !t.done) {
      alert("Reminder: " + t.task);
    }
  });
}

function markDone(index) {
  tasks[index].done = !tasks[index].done;
  saveAndDisplay();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndDisplay();
}

function updateProgress() {
  let doneTasks = tasks.filter(t => t.done).length;
  let percent = tasks.length ? (doneTasks / tasks.length) * 100 : 0;

  document.getElementById("progress").style.width = percent + "%";
  document.getElementById("progressText").innerText = Math.round(percent) + "%";
}

displayTasks();
updateProgress();