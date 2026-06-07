const taskInput =
document.getElementById("taskInput");

const addTaskBtn =
document.getElementById("addTaskBtn");

const taskList =
document.getElementById("taskList");

const filterButtons =
document.querySelectorAll(".filter-btn");

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

let currentFilter = "all";

/* SAVE */

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

/* DISPLAY */

function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "active"){

        filteredTasks =
        tasks.filter(
            task => !task.completed
        );
    }

    if(currentFilter === "completed"){

        filteredTasks =
        tasks.filter(
            task => task.completed
        );
    }

    filteredTasks.forEach(task => {

        const li =
        document.createElement("li");

        li.className =
        task.completed
        ? "task completed"
        : "task";

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button
                class="complete-btn">

                ${task.completed
                ? "Undo"
                : "Done"}

                </button>

                <button
                class="delete-btn">

                Delete

                </button>

            </div>
        `;

        taskList.appendChild(li);
    });
}

/* CREATE */

function addTask(){

    const text =
    taskInput.value.trim();

    if(text === "") return;

    tasks.push({

        id:Date.now(),

        text:text,

        completed:false
    });

    saveTasks();

    renderTasks();

    taskInput.value = "";
}

addTaskBtn.addEventListener(
    "click",
    addTask
);

taskInput.addEventListener(
    "keypress",
    e => {

        if(e.key === "Enter"){

            addTask();
        }
    }
);

/* EVENT DELEGATION */

taskList.addEventListener(
    "click",
    e => {

        const li =
        e.target.closest(".task");

        if(!li) return;

        const id =
        Number(li.dataset.id);

        /* DELETE */

        if(
        e.target.classList.contains(
        "delete-btn"
        )){

            tasks =
            tasks.filter(
            task => task.id !== id
            );
        }

        /* UPDATE */

        if(
        e.target.classList.contains(
        "complete-btn"
        )){

            tasks =
            tasks.map(task => {

                if(task.id === id){

                    task.completed =
                    !task.completed;
                }

                return task;
            });
        }

        saveTasks();

        renderTasks();
    }
);

/* FILTER */

filterButtons.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            filterButtons.forEach(
                b => b.classList.remove(
                "active"
            ));

            btn.classList.add(
            "active"
            );

            currentFilter =
            btn.dataset.filter;

            renderTasks();
        }
    );
});

/* INITIAL LOAD */

renderTasks();