const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add task using DOM createElement method
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskValue = taskInput.value.trim();

  if (taskValue === "") {
    alert("Please enter a task.");
    return;
  }

  const li = document.createElement("li");
  li.className = "list-group-item d-flex flex-column flex-sm-row align-items-sm-center justify-content-between";

  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = taskValue;

  const actions = document.createElement("div");
  actions.className = "task-actions d-flex gap-2";

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "btn btn-success btn-sm";
  toggleBtn.textContent = "Done";

  const editBtn = document.createElement("button");
  editBtn.className = "btn btn-warning btn-sm";
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.textContent = "Delete";

  // Toggle completed task with strike-through
  toggleBtn.addEventListener("click", function () {
    taskText.classList.toggle("completed");
  });

  // Edit task text
  editBtn.addEventListener("click", function () {
    const newTask = prompt("Edit your task:", taskText.textContent);

    if (newTask !== null && newTask.trim() !== "") {
      taskText.textContent = newTask.trim();
    }
  });

  // Delete task using DOM remove method
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  actions.appendChild(toggleBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(taskText);
  li.appendChild(actions);

  taskList.appendChild(li);
  taskInput.value = "";
}