
    let tasks = [
        // {
        //     "name":"test",
        //     "date":"12/2/2026",
        //     "completed":true
        // },
    ]
    readTasks();

// Render the tasks on page load
function renderTasks(){

    document.getElementById("tasks").innerHTML = ""
    let index=0
        for(task of tasks){
            let content = 
            `
                <!-- TASK -->
                <div class="task ${task.completed ? 'completed' : ''}">
                    <!-- TAKSS INFO -->
                    <div style="width:70%;">
                        <h2>${task.name}</h2>

                        <div>
                            <span class="material-symbols-outlined">
                                calendar_month
                            </span>
                            <span>${task.date}</span>
                        </div>
                        </div>
                        <!--// TAKSS INFO //-->
                        <!-- TASKS ACTIONS -->
                        <div style="display: flex;justify-content: space-between;align-items: center;width: auto; gap: 8px;">
                            <button class="circular" style="background-color: red;color: white;" onclick="deleteTask(${index})">
                            <span class="material-symbols-outlined">
                                    delete
                                </span>
                            </button>
                            ${task.completed ? `
                            <button onclick="toggleTaskStatus(${index})" class="circular" style="background-color: red;color: white;">
                                <span class="material-symbols-outlined">
                                    cancel
                                </span>
                            </button>
                            ` : `
                            <button onclick="toggleTaskStatus(${index})" class="circular" style="background-color: green;color: white;">
                                <span class="material-symbols-outlined">
                                    check
                                </span>
                            </button>
                            `}
                            
                            <button class="circular" style="background-color: blue;color: white" onclick="editTask(${index})">
                                <span class="material-symbols-outlined">
                                    edit
                                </span>
                            </button>
                        </div>
                        <!--// TASKS ACTIONS //-->
                            
                    </div>
                    <!--// TASK //-->
                                `
            document.getElementById("tasks").innerHTML += content 
            index++;

        }
    }
// CREATE FUNCTIONALITY
    const modal = document.getElementById("modal");
    const taskInput = document.getElementById("task-input");

    function openModal() {
        taskInput.value = "";
        modal.classList.add("open");
        taskInput.focus();
    }

    function closeModal() {
        modal.classList.remove("open");
    }

    function saveTask() {
        const taskName = taskInput.value.trim();
        if (!taskName) {
            taskInput.focus();
            return;
        }

        let date = new Date();
        date = date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear();

        tasks.push({
            name: taskName,
            date: date,
            completed: false
        });
        storeTasks();
        renderTasks();
        closeModal();
    }

    function addTask() {
        document.getElementById("add-btn").addEventListener("click", openModal);
        document.getElementById("cancel-btn").addEventListener("click", closeModal);
        document.getElementById("save-btn").addEventListener("click", saveTask);

        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });

        taskInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") saveTask();
        });
    }
 
addTask()


// DELETE FUNCTIONALITY
    const deleteModal = document.getElementById("delete-modal");
    const deleteText = document.getElementById("delete-text");
    const deleteCancelBtn = document.getElementById("delete-cancel-btn");
    const deleteConfirmBtn = document.getElementById("delete-confirm-btn");
    let pendingDeleteIndex = null;

    function deleteTask(index) {
        pendingDeleteIndex = index;
        deleteText.textContent = "are you sure with deleting " + tasks[index].name;
        deleteModal.classList.add("open");
    }

    function closeDeleteModal() {
        deleteModal.classList.remove("open");
        pendingDeleteIndex = null;
    }

    function confirmDelete() {
        if (pendingDeleteIndex === null) return;
        tasks.splice(pendingDeleteIndex, 1);
        storeTasks()
        renderTasks();
        closeDeleteModal();
    }

    deleteCancelBtn.addEventListener("click", closeDeleteModal);
    deleteConfirmBtn.addEventListener("click", confirmDelete);

    deleteModal.addEventListener("click", (e) => {
        if (e.target === deleteModal) closeDeleteModal();
    });

    
// UPDATE FUNCTIONALITY
    
    const editModal = document.getElementById("edit-modal");
    const editInput = document.getElementById("edit-input");
    const editCancelBtn = document.getElementById("edit-cancel-btn");
    const editSaveBtn = document.getElementById("edit-save-btn");
    let pendingEditIndex = null;

    function editTask(index) {
        pendingEditIndex = index;
        editInput.value = tasks[index].name;
        editModal.classList.add("open");
        editInput.focus();
    }

    function closeEditModal() {
        editModal.classList.remove("open");
        pendingEditIndex = null;
    }

    function saveEdit() {
        if (pendingEditIndex === null) return;

        const newName = editInput.value.trim();
        if (!newName) {
            editInput.focus();
            return;
        }

        tasks[pendingEditIndex].name = newName;
        storeTasks();
        renderTasks();
        closeEditModal();
    }

    editCancelBtn.addEventListener("click", closeEditModal);
    editSaveBtn.addEventListener("click", saveEdit);

    editInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveEdit();
    });

    // إغلاق الـ modal بالضغط بره الصندوق
    editModal.addEventListener("click", (e) => {
        if (e.target === editModal) closeEditModal();
    });
    
// CHECK STATUS OF TASK
    function toggleTaskStatus(index) {
        let task = tasks[index]
 
        task.completed =  !task.completed   
        storeTasks();

        renderTasks();
    }


// STORAGE FUNCTIONS
      function storeTasks(){
        // LOCALSTORAGE WRITE FUNCTION
        // converting the array that contain json objects to string that localstorage understand 
        let tasksString = JSON.stringify(tasks)
        localStorage.setItem("tasks",tasksString);
}
function readTasks(){
    // LOCALSTORAGE READ FUNCTION
    // converting string array to array that contain json objects
    const saved = localStorage.getItem("tasks");
   // if there is no data in localstorage it will return null so we need to check if it is null or not
    tasks = saved ? JSON.parse(saved) : [];
    renderTasks();

}
