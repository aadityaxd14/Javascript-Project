// 1. Select the elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// 2. Load tasks from local storage (or start with an empty array if none exist)
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

// 3. Function to save our tasks to local storage
function saveTasks() {
  localStorage.setItem('myTasks', JSON.stringify(tasks));
}

// 4. Function to draw the tasks on the screen
function renderTasks() {
// Clear the current list first so we don't get duplicates
  taskList.innerHTML = '';

  // Loop through our array and build the HTML for each task
  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    // Create left container
    const taskLeft = document.createElement('div');
    taskLeft.classList.add('task-left');

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    checkbox.checked = task.completed; // Remember if it was checked!

    // Create text
    const span = document.createElement('span');
    span.textContent = task.text;
    
    // If the task is completed, add the strikethrough class
    if (task.completed) {
      span.classList.add('completed');
    }

    // Listen for checkbox changes
    checkbox.addEventListener('change', function() {
      tasks[index].completed = this.checked; // Update the array
      saveTasks();                           // Save to local storage
      renderTasks();                         // Redraw the list
    });

    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');

    // Listen for delete clicks
    deleteBtn.addEventListener('click', function() {
      tasks.splice(index, 1); // Remove the task from the array
      saveTasks();            // Save the updated array
      renderTasks();          // Redraw the list
    });

    li.appendChild(taskLeft);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

// 5. Function to handle adding a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Push the new task into our array as an object
  tasks.push({
    text: taskText,
    completed: false
  });

  saveTasks();   // Save the new array
  renderTasks(); // Redraw the list

  taskInput.value = ""; // Clear input
}

// 6. Event listeners for adding tasks
addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
  addTask();
  }
});

// 7. Initial render when the page first loads
renderTasks();