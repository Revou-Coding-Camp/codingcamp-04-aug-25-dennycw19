let tasks = [];
let filterType = "all";

// Add task function
function addTask(){
    const taskInput = document.getElementById("task-input");
    const taskDate = document.getElementById("task-due-date");
    const container = document.getElementById("output-container");
    const textMessage = document.getElementById("text-message-box");

    // Validate input, show warning if there are no taskInput or taskDate, also if characters' length is more than 32, else input task
    if(taskInput.value.trim() === "" || taskDate.value === ""){
        textMessage.innerHTML = `
        <span class="material-symbols-outlined">warning</span> Please fill in both task and due date fields.
        `;
        container.classList.remove("hidden");

        // Trigger reflow to allow transition to apply
        void container.offsetWidth;

        // Add class for in transition (fade-in and scale-up)
        container.classList.add("opacity-100", "scale-100");
        container.classList.remove("opacity-0", "scale-95");

        // After 5 seconds, start out transition (fade-out and scale-down)
        setTimeout(() => {
            container.classList.remove("opacity-100", "scale-100");
            container.classList.add("opacity-0", "scale-95");

            // Wait for the transition complete, the hide the element
            setTimeout(() => {
            container.classList.add("hidden");
            }, 500); // 500ms transition duration
        }, 5000);
    }
    // Limit task characters 
    else if(taskInput.value.trim().length > 32){
        textMessage.innerHTML = `
        <span class="material-symbols-outlined">warning</span> Task input character limit is 32.
        `;
        container.classList.remove("hidden");

        // Trigger reflow to allow transition to apply
        void container.offsetWidth;

        // Add class for in transition (fade-in and scale-up)
        container.classList.add("opacity-100", "scale-100");
        container.classList.remove("opacity-0", "scale-95");

        // After 5 seconds, start out transition (fade-out and scale-down)
        setTimeout(() => {
            container.classList.remove("opacity-100", "scale-100");
            container.classList.add("opacity-0", "scale-95");

            // Wait for the transition complete, the hide the element
            setTimeout(() => {
            container.classList.add("hidden");
            }, 500); // 500ms transition duration
        }, 5000);
    }
    // Meet validation requirements, then input task to tasks list
    else{
        tasks.push({
            taskInput: taskInput.value.trim(),
            taskDate: taskDate.value,
            completed: false
        })
        document.getElementById("task-input").value = "";
        document.getElementById("task-due-date").value = "";
        renderTasks();
    }
}

// Delete all tasks function
function deleteAllTasks(){
    const deleteAllModal = document.getElementById("confirmDeleteModal");
    const container = document.getElementById("output-container");
    const textMessage = document.getElementById("text-message-box");

    // If there are no tasks available, show a warning message for 5 seconds with fade-in and fade-out animation
    if(tasks.length === 0){
        textMessage.innerHTML = `
        <span class="material-symbols-outlined">warning</span> There is no task available.
        `;
        container.classList.remove("hidden");

        // Trigger reflow to allow transition to apply
        void container.offsetWidth;

        // Add class for in transition (fade-in and scale-up)
        container.classList.add("opacity-100", "scale-100");
        container.classList.remove("opacity-0", "scale-95");

        // After 5 seconds, start out transition (fade-out and scale-down)
        setTimeout(() => {
            container.classList.remove("opacity-100", "scale-100");
            container.classList.add("opacity-0", "scale-95");

            // Wait for the transition complete, the hide the element
            setTimeout(() => {
            container.classList.add("hidden");
            }, 500); // 500ms transition duration
        }, 5000);
    } 
    // show confirm delete all modal 
    else {
        deleteAllModal.classList.remove("hidden");
        deleteAllModal.innerHTML = `
            <div class="bg-white rounded-xl shadow-xl p-6 w-[90%] max-w-md text-center">
                <h2 class="text-lg font-semibold text-gray-800 mb-4">
                    Are you sure you want to delete all tasks?
                </h2>
                <div class="flex justify-center gap-4 mt-6">
                    <button id="confirm-delete-all-no" class="px-4 py-2 rounded-md bg-gray-200 text-gray-800 hover:bg-gray-300 transition">
                        Cancel
                    </button>
                    <button id="confirm-delete-all-yes" class="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition">
                        Delete All
                    </button>
                </div>
            </div>`;
        
        // confirmed yes delete all
        document.getElementById("confirm-delete-all-yes").onclick = function(){
            tasks = [];
            renderTasks();
            deleteAllModal.classList.add("hidden");
        }

        // confirmed no delete all
        document.getElementById("confirm-delete-all-no").onclick = function(){
            deleteAllModal.classList.add("hidden");
        }    
    }
}

// Delete task at a specific index
function deleteTask(index){
    const deleteModal = document.getElementById("confirmDeleteModal")
    deleteModal.classList.remove("hidden");
    deleteModal.innerHTML = `
        <div class="bg-white rounded-xl shadow-xl p-6 w-[90%] max-w-md text-center">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">
                Are you sure you want to delete this task?
            </h2>
            <div class="flex justify-center gap-4 mt-6">
                <button id="confirm-delete-no" class="px-4 py-2 rounded-md bg-gray-200 text-gray-800 hover:bg-gray-300 transition">
                    Cancel
                </button>
                <button id="confirm-delete-yes" class="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition">
                    Delete 
                </button>
            </div>
        </div>`;

    // confirmed yes delete
    document.getElementById("confirm-delete-yes").onclick = function(){
        tasks.splice(index, 1);
        renderTasks();
        deleteModal.classList.add("hidden");
    }

    // confirmed no delete
    document.getElementById("confirm-delete-no").onclick = function(){
        deleteModal.classList.add("hidden");
    }
}

// mark the task as completed and render task
function completeTask(index){
    tasks[index].completed = true;
    renderTasks();
}

// mark the task as pending and render task
function pendingTask(index){
    tasks[index].completed = false;
    renderTasks();
}

// filtering task by the type of the status and render task
function filterTask(type){
    filterType = type;
    renderTasks();
}

// render the task
function renderTasks(){
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = ""; // Clear previous tasks

    // filter task by the type
    let filteredTasks = tasks;
    if(filterType === "pending"){
        filteredTasks = tasks.filter(task => !task.completed);
    }else if(filterType === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    // show all items in the filtered task
    filteredTasks.forEach((task, index) => {
        const realIndex = tasks.indexOf(task);

        const opacityClass = task.completed ? "opacity-50" : "";
        const statusClass = task.completed ? "bg-green-500" : "bg-yellow-500";
        const buttonClass = task.completed ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-500 hover:bg-green-600";
        
        taskList.innerHTML += `
            <tr class="border-b border-gray-400 hover:bg-gray-400 text-white ${opacityClass}">
                <td class="p-2">${task.taskInput}</td>
                <td class="p-2">${task.taskDate}</td>
                <td class="p-2"><span class="${statusClass} text-white p-1 rounded-lg">${task.completed ? "Completed" : "Pending"}</span></td>
                <td class="p-2 flex gap-2">
                <button class="${buttonClass} text-white p-1 rounded-lg flex items-center justify-center" title="Mark Complete" onclick="${task.completed ? `pendingTask(${realIndex})` : `completeTask(${realIndex})`}"><span class="material-symbols-outlined">${task.completed ? `close_small` : `check`}</span></button>
                <button type="button" class="bg-red-500 hover:bg-red-600 text-white p-1 rounded-lg flex items-center justify-center" onclick="deleteTask(${realIndex})" title="Delete Task"><span class="material-symbols-outlined">delete</span></button>
                </td>
            </tr>`;
    })

    // If the length of filteredtask is 0, then it displays each information based on its type that the task does not exist.
    if(filteredTasks.length === 0){
        if(filterType === "pending"){
            taskList.innerHTML += `
            <tr>
                <td colspan="4" class="p-2 text-center text-white text-1xl">No pending task available</td>
            </tr>`;
        }else if(filterType === "completed"){
            taskList.innerHTML += `
            <tr>
                <td colspan="4" class="p-2 text-center text-white text-1xl">No completed task available</td>
            </tr>`;
        }else{
            taskList.innerHTML += `
            <tr>
                <td colspan="4" class="p-2 text-center text-white text-1xl">No task available</td>
            </tr>`;
        }
    }
}

// show dropdown filter menu by hovering it
document.addEventListener("DOMContentLoaded", () => {
  const dropdownWrapper = document.getElementById("dropdownWrapper");
  const dropdownMenu = document.getElementById("filterDropdownMenu");

  let hideTimeout;

  dropdownWrapper.addEventListener("mouseenter", () => {
    clearTimeout(hideTimeout);
    dropdownMenu.classList.remove("hidden");
  });

  dropdownWrapper.addEventListener("mouseleave", () => {
    hideTimeout = setTimeout(() => {
      dropdownMenu.classList.add("hidden");
    }, 100); // Delay 200ms sebelum menghilang
  });
});
