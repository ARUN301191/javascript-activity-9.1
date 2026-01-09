let tasks = [];

function addTask() {
    const taskInput = document.getElementById('taskInput').value;

    if (taskInput.trim() !== '') {
        tasks.push(taskInput); 
        document.getElementById('taskInput').value = ''; 
        displayTasks();
    } else {
        alert('Please enter a task.'); 
    }
}

// Function to display tasks
function displayTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; 

    tasks.forEach((task, index) => {
        const li = document.createElement('li'); 
        li.textContent = task; 

        const removeButton = document.createElement('button'); 
        removeButton.textContent = 'Remove'; 

        removeButton.onclick = () => removeTask(index); 

        li.appendChild(removeButton); 
        taskList.appendChild(li); 
    });
}

function removeTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}
