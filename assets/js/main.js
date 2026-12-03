const tasksList = document.querySelector("#tasksList");
const form = document.querySelector("#form");
const input = document.querySelector("#input");
let tasks = JSON.parse(localStorage.getItem("toDoList")) || [];
renderTasks();

// *add new task*

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (!title) {
        return;
    };

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false,
        important: false,
    };

    tasks.push(newTask);

    clear();

    input.focus();
    console.log(tasks);

    renderTasks();
    saveTask();
});


//     *display function*        

function renderTasks() {

    tasksList.innerHTML = "";

    tasks.forEach((task) => {
        const taskElement = document.createElement("div");
        taskElement.className = "task";
        taskElement.dataset.id = task.id;
        taskElement.innerHTML = `
                        <span class="icon-star-full ${task.important ? "orange" : ""}"></span>
                    <p class="title-class ${task.completed ? "done" : ""}">${task.title}</p>
                    <div class="icons">

                        <span class="icon-trash"></span>

                        <span class="${task.completed ? "icon-favorite" : "icon-angry2"} "></span>
        `;
        tasksList.append(taskElement);
    });

};

//       *clear function*        

function clear() {

    input.value = "";

}

//       *ubdate function*       

tasksList.addEventListener("click", (e) => {
    const target = e.target;
    console.log(target);
    const taskElement = target.closest(".task");

    if (!taskElement) {
        return;
    }

    const id = taskElement.dataset.id;
    const taskIndex = tasks.findIndex((task) => {
        return String(task.id) === id;
    });
    if (taskIndex === -1) {
        return;
    };
    if (target.classList.contains("icon-trash")) {
        deleteElement(taskIndex);
    };
    if (target.classList.contains("icon-angry2") || target.classList.contains("icon-favorite")) {
        toggleCompleted(taskIndex);
    };
    if (target.classList.contains("icon-star-full")) {
        favoriteElement(taskIndex);
    };
    saveTask();
});

//  function delete  

function deleteElement(index) {

    tasks.splice(index, 1);
    renderTasks();


};

//  *function completed*

function toggleCompleted(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();

};

//  *function  favorite*

function favoriteElement(index) {
    const task = tasks.splice(index, 1)[0];
    task.important = !task.important;
    if (task.important) {
        tasks.unshift(task);
    } else {
        tasks.push(task);
    }
    renderTasks();

}

//            *function save task*        

function saveTask() {
    localStorage.setItem("toDoList", JSON.stringify(tasks));
};



