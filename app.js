const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const emptyMessage = document.getElementById("emptyMessage");

function updateEmptyMessage() {
    if (todoList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

function createTaskElement(taskName) {
    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = taskName;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
        li.remove();
        updateEmptyMessage();
    });

    li.appendChild(taskText);
    li.appendChild(deleteButton);

    return li;
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskName = todoInput.value.trim();

    if (taskName === "") {
        alert("Vui lòng nhập tên công việc!");
        return;
    }

    const taskElement = createTaskElement(taskName);
    todoList.appendChild(taskElement);

    todoInput.value = "";
    todoInput.focus();

    updateEmptyMessage();
});

updateEmptyMessage();