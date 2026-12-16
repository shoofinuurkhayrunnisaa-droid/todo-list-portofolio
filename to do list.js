const toDoForm = document.getElementById("todo-form");
const toDoEntryBox = document.getElementById("todo-entry-box");
const toDoList = document.getElementById("todo-list");
const statusMessage = document.getElementById("status-message");
const taskCounter = document.getElementById("task-counter");

toDoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addToDoItem();
});

function updateCounter() {
    const total = toDoList.children.length;
    const completed = toDoList.getElementsByClassName("completed").length;
    taskCounter.textContent = `TASKS: ${total} | DONE: ${completed}`;
}

function newToDoItem(itemText, completed) {
    const toDoItem = document.createElement("li");
    const toDoText = document.createTextNode(itemText);
    toDoItem.appendChild(toDoText);

    if (completed) {
        toDoItem.classList.add("completed");
    }

    toDoList.appendChild(toDoItem);
    toDoItem.addEventListener("dblclick", toggleToDoItemState);
    updateCounter();
}

function addToDoItem() {
    const itemText = toDoEntryBox.value.trim();
    if (itemText === "") {
        showStatus("[ERROR] Input string cannot be empty!", "#fb7185");
        return;
    }
    newToDoItem(itemText, false);
    toDoEntryBox.value = "";
    toDoEntryBox.focus();
}

function toggleToDoItemState() {
    this.classList.toggle("completed");
    updateCounter();
}

function clearCompletedToDoItems() {
    const completedItems = toDoList.getElementsByClassName("completed");
    while (completedItems.length > 0) {
        completedItems.item(0).remove();
    }
    updateCounter();
    showStatus("[INFO] Completed tasks purged.", "#fbbf24");
}

function emptyList() {
    while (toDoList.children.length > 0) {
        toDoList.children.item(0).remove();
    }
    localStorage.removeItem("toDos");
    updateCounter();
    showStatus("[WARN] All tasks deleted from memory.", "#fb7185");
}

function saveList() {
    const toDos = [];
    for (let i = 0; i < toDoList.children.length; i++) {
        const toDo = toDoList.children.item(i);
        toDos.push({
            "task": toDo.innerText,
            "completed": toDo.classList.contains("completed")
        });
    }
    localStorage.setItem("toDos", JSON.stringify(toDos));
    showStatus("[OK] Saved to localStorage (JSON).", "#34d399");
}

function loadList() {
    if (localStorage.getItem("toDos") !== null) {
        const toDos = JSON.parse(localStorage.getItem("toDos"));
        for (let i = 0; i < toDos.length; i++) {
            newToDoItem(toDos[i].task, toDos[i].completed);
        }
    }
    updateCounter();
}

function showStatus(text, color) {
    statusMessage.textContent = text;
    statusMessage.style.color = color;
    setTimeout(() => { statusMessage.textContent = ""; }, 2500);
}

loadList();
