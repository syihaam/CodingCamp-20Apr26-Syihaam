function updateTime() {
  const now = new Date();
  document.getElementById("time").innerText = now.toLocaleString();

  let greet = "Selamat Malam";
  if (now.getHours() < 12) greet = "Selamat Pagi";
  else if (now.getHours() < 18) greet = "Selamat Siang";

  const name = localStorage.getItem("name") || "User";
  document.getElementById("greeting").innerText = `${greet}, ${name}`;
}
setInterval(updateTime, 1000);


// ======================
function saveName() {
  const name = document.getElementById("nameInput").value;
  if (name.trim() === "") return;
  localStorage.setItem("name", name);
  updateTime();
}


// ======================
function toggleTheme() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}


(function () {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
})();

// ======================
let time = 1500;
let interval = null;

function updateTimer() {
  let m = Math.floor(time / 60);
  let s = time % 60;
  document.getElementById("timer").innerText =
    `${m}:${s < 10 ? "0" : ""}${s}`;
}

function startTimer() {
  if (interval !== null) return;

  interval = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimer();
    } else {
      clearInterval(interval);
      interval = null;
      alert("Waktu habis!");
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  time = 1500;
  updateTimer();
}

function setCustomTime() {
  const min = document.getElementById("customTime").value;
  if (!min || min <= 0) return;

  clearInterval(interval);
  interval = null;
  time = min * 60;
  updateTimer();
}

// ======================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    const li = document.createElement("li");

    li.innerText = task;

    const del = document.createElement("button");
    del.innerText = "X";
    del.onclick = () => deleteTask(i);

    li.appendChild(del);
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") return;

  tasks.push(input.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();

// ======================

let links = JSON.parse(localStorage.getItem("links")) || [];

function renderLinks() {
  const box = document.getElementById("links");
  box.innerHTML = "";

  links.forEach((l) => {
    const a = document.createElement("a");
    a.href = l.url;
    a.innerText = l.name;
    a.target = "_blank";

    box.appendChild(a);
  });
}

function addLink() {
  const name = document.getElementById("linkName").value;
  const url = document.getElementById("linkURL").value;

  if (name.trim() === "" || url.trim() === "") return;

  links.push({ name, url });
  localStorage.setItem("links", JSON.stringify(links));

  renderLinks();
}

renderLinks();

updateTimer();
updateTime();