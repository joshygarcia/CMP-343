// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array called tasks.
// TODO: Call the render function to update the table with the new tasks.

// Section 2: App State Variables
let tasks = [];

// Section 3: Cached Element References
const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

// Section 4: Functions and Event Listeners
function handleSubmission(event) {
  event.preventDefault();

  const taskName = document.getElementById("taskName").value.trim();
  const taskDescription = document.getElementById("taskDescription").value.trim();
  const taskDeadline = document.getElementById("taskDeadline").value;

  if (!taskName || !taskDeadline) {
    alert("Task name and deadline are required!");
    return;
  }

  tasks.push({
    name: taskName,
    description: taskDescription,
    deadline: taskDeadline,
    completed: false
  });

  render();
  taskForm.reset();
}

function render() {
  if (!tasks.length) {
    taskTable.innerHTML = "";
    return;
  }

  taskTable.innerHTML = `
    <thead>
      <tr>
        <th>Task Name</th>
        <th>Description</th>
        <th>Deadline</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      ${tasks
        .map(
          (task, index) => `
        <tr class="${task.completed ? "completed" : ""}">
          <td>${task.name}</td>
          <td>${task.description || "-"}</td>
          <td>${task.deadline}</td>
          <td>${task.completed ? "Complete" : "Pending"}</td>
          <td>
            <button type="button" onclick="markTaskComplete(${index})">Complete</button>
            <button type="button" onclick="removeTask(${index})">Remove</button>
          </td>
        </tr>`
        )
        .join("")}
    </tbody>
  `;
}

function markTaskComplete(index) {
  if (!tasks[index]) {
    return;
  }

  tasks[index].completed = !tasks[index].completed;
  render();
}

function removeTask(index) {
  tasks.splice(index, 1);
  render();
}

function init() {
  taskTable.innerHTML = "";
  tasks = [];
  render();
}

taskForm.addEventListener("submit", handleSubmission);
init();
