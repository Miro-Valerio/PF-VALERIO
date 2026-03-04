
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = 'all'; 

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskdisplay = document.getElementById("taskdisplay");
const taskCounter = document.getElementById("taskCounter");

// Add  functionality
addBtn.addEventListener("click", function () {
    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
});

// Filter buttons
document.getElementById("allBtn").addEventListener("click", function () {
    currentFilter = 'all';
    renderTasks();
});

document.getElementById("completedBtn").addEventListener("click", function () {
    currentFilter = 'completed';
    renderTasks();
});

document.getElementById("pendingBtn").addEventListener("click", function () {
    currentFilter = 'pending';
    renderTasks();
});

// Render Function
function renderTasks() {
    taskList.innerHTML = "";
    taskCounter.textContent = `Total Tasks: ${tasks.length}`;

    // Loading effect
    setTimeout(() => {
        let filteredTasks = tasks;

        if (currentFilter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        } else if (currentFilter === 'pending') {
            filteredTasks = tasks.filter(task => !task.completed);
        }

        if (filteredTasks.length === 0) {
            taskdisplay.style.display = "block";
        } else {
            taskdisplay.style.display = "none";
        }

        filteredTasks.forEach((task, index) => {
            const li = document.createElement("li");

            if (task.completed) {
                li.classList.add("completed");
            }

            li.setAttribute("data-index", index);
            li.textContent = task.text;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("delete-btn");
            deleteBtn.setAttribute("data-index", index);

            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }, 1000); 
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Event Delegation
taskList.addEventListener("click", function (e) {
    const index = e.target.getAttribute("data-index");

    // Delete button
    if (e.target.classList.contains("delete-btn")) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
        return;
    }

    
    if (e.target.tagName === "LI") {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    }
});

// Initial render
renderTasks();
/* Reflection answer
1. How does your application manage state?
It uses a tasks array to store all tasks. Each task has text and a completed status. The array updates when we add, delete, or complete a task.

2. Why is renderTasks() necessary after updating the array?
Because changing the array does not change the screen. renderTasks() updates the HTML to match the array.

3. What is event delegation and why is it efficient?
Event delegation adds one listener to the parent (<ul>) instead of each task. It works for new tasks and uses less code.

4. What happens if you manipulate the DOM but not the state?
The screen may change temporarily, but when the list re-renders, changes are lost because the array did not update.
*/