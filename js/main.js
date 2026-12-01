
import {
    getTasks,
    addTask,
    toggleTask,
    deleteTask,
    editTask
} from "./taskservice.js";

import {
    renderTasks,
    updateStatistics
} from "./ui.js";

import { showDailyQuote } from "./quoteservice.js";


let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

let allFilter = document.getElementById("allFilter");
let completedFilter = document.getElementById("completedFilter");
let pendingFilter = document.getElementById("pendingFilter");

let currentFilter = "all";


function refreshUI() {

    let tasks = getTasks();

    renderTasks(tasks, taskList, currentFilter, {

        onToggle: function(id) {
            toggleTask(id);
            refreshUI();
        },

        onDelete: function(id) {
            if (confirm("Delete this task?")) {
                deleteTask(id);
                refreshUI();
            }
        },

        onEdit: function(task) {

            let newTitle = prompt("Edit task:", task.title);

            if (newTitle !== null && newTitle.trim() !== "") {
                editTask(task.id, newTitle.trim());
                refreshUI();
            }

        }

    });

    updateStatistics(tasks);

}


function handleAddTask() {

    let title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    addTask(title);

    taskInput.value = "";

    refreshUI();

}


addTaskBtn.addEventListener("click", handleAddTask);


taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        handleAddTask();
    }

});


function changeFilter(filter) {

    currentFilter = filter;

    allFilter.classList.toggle("active", filter === "all");

    completedFilter.classList.toggle("active", filter === "completed");

    pendingFilter.classList.toggle("active", filter === "pending");

    refreshUI();

}


allFilter.addEventListener("click", function() {
    changeFilter("all");
});

completedFilter.addEventListener("click", function() {
    changeFilter("completed");
});

pendingFilter.addEventListener("click", function() {
    changeFilter("pending");
});


showDailyQuote();

refreshUI();
