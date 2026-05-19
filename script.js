window.onload = loadTasks;


/* TO DO LIST */

function addTask() {

    let input =
    document.getElementById("taskInput");

    let task =
    input.value.trim();

    if(task === ""){

        alert("Please enter a task!");

        return;
    }

    createTask(task);

    saveTask(task);

    input.value = "";
}


function createTask(task){

    let li =
    document.createElement("li");

    li.className =
    "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `

        <span onclick="toggleTask(this)">
            ${task}
        </span>

        <button
        class="btn btn-danger btn-sm"
        onclick="deleteTask(this)">

            X

        </button>
    `;

    document
    .getElementById("taskList")
    .appendChild(li);
}


function toggleTask(task){

    task.classList.toggle("completed");
}


function deleteTask(btn){

    let text =
    btn.parentElement.innerText
    .replace("X", "")
    .trim();

    btn.parentElement.remove();

    removeTask(text);
}


/* LOCAL STORAGE */

function saveTask(task){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


function loadTasks(){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    tasks.forEach(task =>
        createTask(task)
    );
}


function removeTask(taskText){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    tasks =
    tasks.filter(t => t !== taskText);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


/* PRAYER TRACKER */

function togglePrayer(btn){

    btn.classList.toggle("btn-outline-dark");

    btn.classList.toggle("btn-custom");

    btn.parentElement.classList.toggle("done");
}


/* DARK MODE */

function darkMode(){

    document.body.classList.toggle("dark-mode");
}