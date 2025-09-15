function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    let taskList = document.getElementById("taskList");

    // Create <li> element
    let li = document.createElement("li");
    li.textContent = taskText;

    // Toggle complete on click
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        saveTasks();
    });

    // Right-click to delete
    li.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        li.remove();
        saveTasks();
    });

    taskList.appendChild(li);
    taskInput.value = "";
    saveTasks();
}

// Save tasks to localStorage
function saveTasks() {
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(function (li) {
        tasks.push({ 
            text: li.textContent, 
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks on page load
function loadTasks() {
    let saved = localStorage.getItem("tasks");
    if (saved) {
        let tasks = JSON.parse(saved);
        tasks.forEach(function (task) {
            let li = document.createElement("li");
            li.textContent = task.text;
            if (task.completed) {
                li.classList.add("completed");
            }

            li.addEventListener("click", function () {
                li.classList.toggle("completed");
                saveTasks();
            });

            li.addEventListener("contextmenu", function (e) {
                e.preventDefault();
                li.remove();
                saveTasks();
            });

            document.getElementById("taskList").appendChild(li);
        });
    }
}

window.onload = loadTasks;
