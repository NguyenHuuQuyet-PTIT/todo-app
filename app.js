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

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskName = todoInput.value.trim();

    if (taskName === "") {
        alert("Vui lòng nhập tên công việc!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskName;

    todoList.appendChild(li);

    todoInput.value = "";
    todoInput.focus();

    updateEmptyMessage();
});

updateEmptyMessage();