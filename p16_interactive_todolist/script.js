const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const taskItem = document.createElement("li");
    taskItem.textContent = taskText;
    taskItem.classList.add("task");

    taskList.appendChild(taskItem);

    taskItem.addEventListener("click", _ => 
        taskList.removeChild(taskItem));

    taskInput.value = "";
}