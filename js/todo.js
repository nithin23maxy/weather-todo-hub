let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(filter === "active"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(filter === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button class="complete"
                    onclick="toggleTask(${index})">
                    ✓
                </button>

                <button class="edit"
                    onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete"
                    onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

function addTask(){

    const text = taskInput.value.trim();

    if(text===""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        text:text,
        completed:false
    });

    saveTasks();

    renderTasks();

    taskInput.value="";

}

function toggleTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    renderTasks();

}

function editTask(index){

    const newTask = prompt("Edit Task",tasks[index].text);

    if(newTask!==null && newTask.trim()!==""){

        tasks[index].text = newTask;

        saveTasks();

        renderTasks();

    }

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

function filterTasks(type){

    renderTasks(type);

}

addBtn.addEventListener("click",addTask);

taskInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        addTask();
    }

});

renderTasks();