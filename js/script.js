console.log("Script loaded successfully");

let tasks = [];
let filterType = "all";


function addTask(){
    const taskInput = document.getElementById("task-input");
    const taskDate = document.getElementById("task-date");
    const container = document.getElementById("output-container");
    const textMessage = document.getElementById("text-message-box");

    console.log("Task Input: ", taskInput.value.trim());
    console.log("Task Date: ", taskDate.value);

    // Validate input
    if(taskInput.value.trim() === "" || taskDate.value === ""){
        textMessage.innerHTML = `
        <span class="material-symbols-outlined">warning</span> Please fill in both task and date fields.
        `;
        container.classList.remove("hidden");

        // Trigger reflow to allow transition to apply
        void container.offsetWidth;

        // Tambahkan kelas untuk transisi masuk
        container.classList.add("opacity-100", "scale-100");
        container.classList.remove("opacity-0", "scale-95");

        // Setelah 5 detik, mulai transisi keluar
        setTimeout(() => {
            container.classList.remove("opacity-100", "scale-100");
            container.classList.add("opacity-0", "scale-95");

            // Tunggu hingga transisi selesai, lalu sembunyikan elemen
            setTimeout(() => {
            container.classList.add("hidden");
            }, 500); // 500ms sesuai duration transisi
        }, 5000);
    }else if(taskInput.value.trim().length > 32){
        textMessage.innerHTML = `
        <span class="material-symbols-outlined">warning</span> Task input character limit is 32.
        `;
        container.classList.remove("hidden");

        // Trigger reflow to allow transition to apply
        void container.offsetWidth;

        // Tambahkan kelas untuk transisi masuk
        container.classList.add("opacity-100", "scale-100");
        container.classList.remove("opacity-0", "scale-95");

        // Setelah 5 detik, mulai transisi keluar
        setTimeout(() => {
            container.classList.remove("opacity-100", "scale-100");
            container.classList.add("opacity-0", "scale-95");

            // Tunggu hingga transisi selesai, lalu sembunyikan elemen
            setTimeout(() => {
            container.classList.add("hidden");
            }, 500); // 500ms sesuai duration transisi
        }, 5000);
    }else{
        tasks.push({
            taskInput: taskInput.value.trim(),
            taskDate: taskDate.value,
            completed: false
        })
        console.log("Task added: ", tasks);
        document.getElementById("task-input").value = "";
        document.getElementById("task-date").value = "";
        renderTasks();
    }
}

function deleteAllTasks(){
    const deleteAllModal = document.getElementById("confirmDeleteModal");
    const container = document.getElementById("output-container");
    const textMessage = document.getElementById("text-message-box");

    if(tasks.length === 0){
        console.log("gak ono task cok");
        textMessage.innerHTML = `
        <span class="material-symbols-outlined">warning</span> There is no task available.
        `;
        container.classList.remove("hidden");

        // Trigger reflow to allow transition to apply
        void container.offsetWidth;

        // Tambahkan kelas untuk transisi masuk
        container.classList.add("opacity-100", "scale-100");
        container.classList.remove("opacity-0", "scale-95");

        // Setelah 5 detik, mulai transisi keluar
        setTimeout(() => {
            container.classList.remove("opacity-100", "scale-100");
            container.classList.add("opacity-0", "scale-95");

            // Tunggu hingga transisi selesai, lalu sembunyikan elemen
            setTimeout(() => {
            container.classList.add("hidden");
            }, 500); // 500ms sesuai duration transisi
        }, 5000);
    } else {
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
        

        document.getElementById("confirm-delete-all-yes").onclick = function(){
            tasks = [];
            console.log("All tasks deleted.");
            renderTasks();
            deleteAllModal.classList.add("hidden");
        }

        document.getElementById("confirm-delete-all-no").onclick = function(){
            deleteAllModal.classList.add("hidden");
        }    
    }

    

    
}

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
    document.getElementById("confirm-delete-yes").onclick = function(){
        tasks.splice(index, 1);
        console.log("Task deleted at index: ", index);
        renderTasks();
        deleteModal.classList.add("hidden");
    }

    document.getElementById("confirm-delete-no").onclick = function(){
        deleteModal.classList.add("hidden");
    }
    
}

function completeTask(index){
    tasks[index].completed = true;
    console.log("Task completed at index: ", index);
    renderTasks();
}

function pendingTask(index){
    tasks[index].completed = false;
    console.log("Task pending at index: ", index);
    renderTasks();
}

function filterTask(type){
    filterType = type;
    console.log("Filter type: ", type);
    renderTasks();
}

function renderTasks(){
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = ""; // Clear previous tasks

    let filteredTasks = tasks;
    if(filterType === "pending"){
        filteredTasks = tasks.filter(task => !task.completed);
    }else if(filterType === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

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

    // if(tasks.length === 0){
    //     taskList.innerHTML += `
    //     <tr>
    //         <td colspan="4" class="p-2 text-center text-white text-1xl">No task available</td>
    //     </tr>`;
    // }
}

// function filterDropdown(){
//     const dropdownWrapper = document.getElementById("dropdownWrapper");
//     const dropdownMenu = document.getElementById("filterDropdownMenu");


// }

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
