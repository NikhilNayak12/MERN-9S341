const taskBody = document.getElementById("todoList");
const titleInput = document.getElementById("todoInput");
const descriptionInput = document.getElementById("todoDescription");

function addTask() {
    const title = titleInput.value;
    const description = descriptionInput.value;
    if(!title || !description) {
        alert("Please enter both title and description.");
        return;
    }
    taskBody.appendChild(createTaskItem(title, description));
    titleInput.value = "";
    descriptionInput.value = "";
}

function createTaskItem(title, description) {
    const taskItem = document.createElement("li");
    const taskTitle = title;
    const taskDesc = description;
    taskItem.innerHTML = `<strong>${title}</strong>: ${description}
        <button onclick="markCompleted(this)">Mark Completed</button>
        <button onclick="deleteTask(this)">Delete</button>`;
    return taskItem;
}

function markCompleted(button) {
    const taskItem = button.parentElement;
    const taskDiv = document.createElement("div");
    const taskTitle = title;
    const taskDesc = desc;
    taskDiv.append(taskTitle);
    taskDiv.append(taskDesc);
    taskDiv.style.textDecoration = "line-through";
}

function deleteTask(button) {
    const taskItem = button.parentElement;
    taskBody.removeChild(taskItem);
}