
export function renderTasks(tasks, taskList, currentFilter, callbacks) {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "completed") {
            return task.completed === true;
        }

        if (currentFilter === "pending") {
            return task.completed === false;
        }

        return true;

    });

    if (filteredTasks.length === 0) {

        let message = document.createElement("p");

        message.textContent = tasks.length === 0
            ? "No tasks yet. Add your first task!"
            : "No tasks found.";

        message.className = "empty-message";

        taskList.appendChild(message);

    }

    filteredTasks.forEach(function(task) {

        let card = document.createElement("div");
        card.className = "task-card";

        let info = document.createElement("div");
        info.className = "task-info";

        let title = document.createElement("span");
        title.textContent = task.title;
        title.className = "task-title";

        if (task.completed) {
            title.classList.add("completed");
        }

        let status = document.createElement("span");
        status.textContent = task.completed ? "Completed" : "Pending";
        status.className = "task-status";

        let actions = document.createElement("div");
        actions.className = "task-actions";

        let completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.className = "complete-btn";

        completeBtn.addEventListener("click", function() {
            callbacks.onToggle(task.id);
        });

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function() {
            callbacks.onEdit(task);
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            callbacks.onDelete(task.id);
        });

        info.appendChild(title);
        info.appendChild(status);

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        card.appendChild(info);
        card.appendChild(actions);

        taskList.appendChild(card);

    });

}


export function updateStatistics(tasks) {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

}
