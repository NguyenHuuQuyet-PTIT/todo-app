const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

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
});