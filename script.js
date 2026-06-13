const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function renderTasks(){

    taskList.innerHTML = "";

    let filtered = tasks;

    if(currentFilter === "active"){
        filtered = tasks.filter(
            task => !task.completed
        );
    }

    if(currentFilter === "completed"){
        filtered = tasks.filter(
            task => task.completed
        );
    }

    filtered.forEach((task,index)=>{

        const li =
        document.createElement("li");

        li.className="task";

        li.innerHTML=`

        <div class="left">

            <input
                type="checkbox"
                class="toggle"
                ${task.completed ? "checked" : ""}
            >

            <span class="${
                task.completed ? "completed" : ""
            }">
                ${task.text}
            </span>

        </div>

        <div class="menu">

            <button class="menu-btn">
                ▼
            </button>

            <div class="dropdown">

                <button class="edit">
                    Edit
                </button>

                <button class="delete">
                    Delete
                </button>

            </div>

        </div>

        `;

        const toggle =
        li.querySelector(".toggle");

        toggle.addEventListener(
            "change",
            ()=>{
                task.completed =
                !task.completed;

                saveTasks();
                renderTasks();
            }
        );

        const menuBtn =
        li.querySelector(".menu-btn");

        const dropdown =
        li.querySelector(".dropdown");

        menuBtn.addEventListener(
            "click",
            ()=>{
                dropdown.classList.toggle(
                    "show"
                );
            }
        );

        const editBtn =
        li.querySelector(".edit");

        editBtn.addEventListener(
            "click",
            ()=>{

                const updated =
                prompt(
                    "Edit Task",
                    task.text
                );

                if(updated){

                    task.text =
                    updated;

                    saveTasks();
                    renderTasks();
                }
            }
        );

        const deleteBtn =
        li.querySelector(".delete");

        deleteBtn.addEventListener(
            "click",
            ()=>{

                tasks.splice(
                    tasks.indexOf(task),
                    1
                );

                saveTasks();
                renderTasks();
            }
        );

        taskList.appendChild(li);

    });
}

addBtn.addEventListener(
    "click",
    ()=>{

        const text =
        taskInput.value.trim();

        if(text==="") return;

        tasks.push({
            text:text,
            completed:false
        });

        saveTasks();

        taskInput.value="";

        renderTasks();
    }
);

document
.querySelectorAll("[data-filter]")
.forEach(btn=>{

    btn.addEventListener(
        "click",
        ()=>{

            currentFilter =
            btn.dataset.filter;

            renderTasks();
        }
    );

});

renderTasks();