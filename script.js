const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("date");
const priorityInput = document.getElementById("priority");
const todoForm = document.getElementById("todoForm");

// Containers
const todayContainer = document.getElementById("todaysTodo");
const futureContainer = document.getElementById("futureTodo");
const completedContainer = document.getElementById("completedTodo");

// Empty messages
const emptyToday = document.getElementById("todoNotFoundTodays");
const emptyFuture = document.getElementById("todoNotFoundFuture");
const emptyCompleted = document.getElementById("todoNotFoundCompleted");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Add TODO
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTodo = {
    id: Date.now(),
    name: todoInput.value,
    date: dateInput.value,
    priority: priorityInput.value,
    completed: false,
  };

  todos.push(newTodo);
  saveAndRender();
  todoForm.reset();
});

// RENDER TODOS
function renderTodos() {
  todayContainer.innerHTML = "";
  futureContainer.innerHTML = "";
  completedContainer.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  let todayCount = 0;
  let futureCount = 0;
  let completedCount = 0;

  todos.forEach((todo) => {
    const todoDiv = createTodoElement(todo);

    if (todo.completed) {
      completedContainer.appendChild(todoDiv);
      completedCount++;
    } else if (todo.date === today || todo.date < today) {
      todayContainer.appendChild(todoDiv);
      todayCount++;
    } else {
      futureContainer.appendChild(todoDiv);
      futureCount++;
    }
  });

  emptyToday.style.display = todayCount ? "none" : "block";
  emptyFuture.style.display = futureCount ? "none" : "block";
  emptyCompleted.style.display = completedCount ? "none" : "block";
}

// Our ToDO Card
function createTodoElement(todo) {
  const div = document.createElement("div");
  div.className = "todoItem";

  div.innerHTML = `
    <span class="todoName">${todo.name}</span>
    <span>${todo.date}</span>
    <span class="priority ${todo.priority.toLowerCase()}">
      ${todo.priority}
    </span>
    <div class="actions">
      <button class="complete" data-id="${todo.id}">✔️</button>
      <button class="delete" data-id="${todo.id}">🗑️</button>
    </div>
  `;

  return div;
}

// Wheteher Completed and Deleted
document.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);

  if (e.target.classList.contains("complete")) {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = true;
      saveAndRender();
    }
  }

  if (e.target.classList.contains("delete")) {
    todos = todos.filter((t) => t.id !== id);
    saveAndRender();
  }
});

// SAVE + RENDER
function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

// Initial Load to check any todos
renderTodos();
