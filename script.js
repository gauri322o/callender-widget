/* ---------- calendar ---------- */
function updateCalendar() {
    const now = new Date();
    const day = now.getDate();
    const monthNames = ["january", "february", "march", "april", "may",
        "june", "july", "august", "september", "october", "november", "december"];

    const month = monthNames[now.getMonth()];

    document.getElementById('day').textContent = day;
    document.getElementById('month').textContent = month;
}

updateCalendar();
setInterval(updateCalendar, 60 * 1000); // keeps the date right after midnight

/* ---------- todo ---------- */
const STORAGE_KEY = "gauri-calendar-tasks";
const listEl = document.getElementById("list");
const footEl = document.getElementById("foot");

let tasks = [];
try {
    tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (e) {
    tasks = [];
}

function save() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) { /* storage unavailable, tasks just won't persist */ }
}

function renderTasks() {
    listEl.innerHTML = "";

    if (!tasks.length) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "nothing to do";
        listEl.appendChild(empty);
        return;
    }

    tasks.forEach((task, i) => {
        const li = document.createElement("li");
        li.className = "task";

        const label = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = task.done;
        box.onchange = () => { task.done = box.checked; save(); };

        const check = document.createElement("span");
        check.className = "check";

        const text = document.createElement("span");
        text.className = "text";
        text.textContent = task.text;

        label.append(box, check, text);

        const del = document.createElement("button");
        del.className = "del";
        del.textContent = "x";
        del.title = "delete task";
        del.onclick = () => { tasks.splice(i, 1); save(); renderTasks(); };

        li.append(label, del);
        listEl.appendChild(li);
    });
}

function showAddButton() {
    footEl.innerHTML = "";
    const btn = document.createElement("button");
    btn.id = "add";
    btn.textContent = "+ add task";
    btn.onclick = showInput;
    footEl.appendChild(btn);
}

function showInput() {
    footEl.innerHTML = "";
    const input = document.createElement("input");
    input.type = "text";
    input.id = "new";
    input.maxLength = 40;
    input.placeholder = "new task + enter";
    footEl.appendChild(input);
    input.focus();

    input.onkeydown = (e) => {
        if (e.key === "Enter") {
            const value = input.value.trim();
            if (value) {
                tasks.push({ text: value, done: false });
                save();
                renderTasks();
                listEl.scrollTop = listEl.scrollHeight;
            }
            showAddButton();
        } else if (e.key === "Escape") {
            showAddButton();
        }
    };
    input.onblur = showAddButton;
}

renderTasks();
showAddButton();