const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');
const itemTemplate = document.getElementById('todoItemTemplate');

let editMode = false;
let currentEditItem = null;

function createTodoItem(text) {
  const template = itemTemplate.content.cloneNode(true);
  const listItem = template.querySelector('li');
  const taskText = template.querySelector('.task-text');
  const editBtn = template.querySelector('.edit-btn');
  const deleteBtn = template.querySelector('.delete-btn');

  taskText.textContent = text;

  editBtn.addEventListener('click', () => startEditTask(listItem, taskText));
  deleteBtn.addEventListener('click', () => listItem.remove());

  return listItem;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }

  if (editMode && currentEditItem) {
    const taskText = currentEditItem.querySelector('.task-text');
    taskText.textContent = text;
    resetInput();
    return;
  }

  const todoItem = createTodoItem(text);
  todoList.prepend(todoItem);
  taskInput.value = '';
  taskInput.focus();
}

function startEditTask(listItem, taskText) {
  editMode = true;
  currentEditItem = listItem;
  taskInput.value = taskText.textContent;
  addButton.textContent = 'Save';
  taskInput.focus();
}

function resetInput() {
  editMode = false;
  currentEditItem = null;
  taskInput.value = '';
  addButton.textContent = 'Add Task';
}

addButton.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});
