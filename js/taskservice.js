
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get all tasks
export function getTasks() {
    return tasks;
}

// Add task
export function addTask(title) {

    let newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    return tasks;
}

// Complete or undo task
export function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    saveTasks();

    return tasks;
}

// Delete task
export function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();

    return tasks;
}

// Edit task
export function editTask(id, newTitle) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {
                ...task,
                title: newTitle
            };

        }

        return task;

    });

    saveTasks();

    return tasks;
}
