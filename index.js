

const taskInput = document.getElementById('taskInput');
const taskDesc = document.getElementById('taskDesc');
const addTaskButton = document.getElementById('addTaskButton');
const tasksContainer = document.querySelector('.tasks');
const tasks = document.getElementById('tasks');
let deleteButton = document.querySelector('.deleteTaskButton');
const clearTasksButton = document.getElementById('clearTasksButton');
const day = document.getElementById('day');
const date = document.getElementById('date');
const monoth = document.getElementById('month');
const today = new Date();
const deadline = document.getElementById('deadline'); 
const taskCount = document.getElementById('taskCount');

day.textContent = today.toLocaleDateString( 'hun-US', { weekday: 'long' }).charAt(0).toUpperCase() + today.toLocaleDateString('hun-US', { weekday: 'long' }).slice(1);
date.textContent = today.getDate();
monoth.textContent = today.toLocaleDateString('hun-US', { month: 'long' }).charAt(0).toUpperCase() + today.toLocaleDateString('hun-US', { month: 'long' }).slice(1);  

deadline.value = today.toISOString().split('T')[0]; 

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('.task').forEach(task => {
        tasks.push({
            title: task.querySelector('.taskTitle').textContent,
            desc: task.querySelector('.taskDesc').textContent,
            daysLeft: task.querySelector('.dayDeadline').textContent
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
        const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        savedTasks.forEach(taskData => {
            const task = document.createElement('div');
            task.classList.add('task');

            const taskName = document.createElement('h3');
            taskName.classList.add('taskTitle');
            taskName.textContent = taskData.title;

            const taskDescription = document.createElement('p');
            taskDescription.classList.add('taskDesc');
            taskDescription.textContent = taskData.desc;

            const deleteButton = document.createElement('button');
            deleteButton.classList.add('deleteTaskButton');
            deleteButton.textContent = 'X';
            deleteButton.addEventListener('click', (e) => {
                e.target.closest('.task').remove();
                saveTasks();
                updateTaskCount();
            });

            const dayDeadline = document.createElement('p');
            dayDeadline.classList.add('dayDeadline');
            dayDeadline.textContent = taskData.daysLeft;

            const buttonsContainer = document.createElement('div');
            buttonsContainer.classList.add('buttons');
            buttonsContainer.append(deleteButton, dayDeadline);

            task.append(taskName, taskDescription, buttonsContainer);
            tasksContainer.appendChild(task);
        });
        updateTaskCount();
    
    

    }

 window.document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
   
})


function countDate() {
    deadlineValue = document.getElementById('deadline').value; 
   
   if(deadlineValue === '') {
        alert('Please select a deadline');
        return;
    }
    const oneDay = 24 * 60 * 60 * 1000; 
    const deadlineDate = new Date(deadlineValue);
    const daysLeft = Math.round((deadlineDate - today) / oneDay);
    return daysLeft;
}


addTaskButton.addEventListener('click', () => {
    if(taskInput.value.trim() === '') {
       alert('Please enter a task name');
        return;
    }

    


    let task = document.createElement('div');
    task.classList.add('task');

    let taskName = document.createElement('h3');
    taskName.classList.add('taskTitle');
    taskName.textContent = taskInput.value;

    let taskDescription = document.createElement('p');
    taskDescription.classList.add('taskDesc');
    if(taskDesc.value.trim() !== '')   taskDescription.textContent = taskDesc.value;
    else taskDescription.textContent = 'No description provided';

    let deleteButton = document.createElement('button');
    deleteButton.textContent = 'X';
    deleteButton.classList.add('deleteTaskButton');


    let daysLeft = countDate();
    let daydeadline = document.createElement('p');
    daydeadline.classList.add('dayDeadline');
    if(daysLeft < 0) {
        alert('The deadline cannot be in the past');
        return;
       
    }

    else if(daysLeft === 0) {
        daydeadline.textContent = 'Today';
    }
    else{
        daydeadline.textContent = `${daysLeft} days left`;
    }

    if(daysLeft> 5) {
        daydeadline.style.color = 'green';
    }
    else if(daysLeft <= 5 && daysLeft >= 2) {
        daydeadline.style.color = 'orange';
    }

    
    

    

   

    let buttonsContainer = document.createElement('div');
    buttonsContainer.classList.add('buttons');
    buttonsContainer.appendChild(deleteButton);
    buttonsContainer.appendChild(daydeadline);
  

    task.appendChild(taskName);
    task.appendChild(taskDescription);
    task.appendChild(buttonsContainer);
    ;

    tasksContainer.appendChild(task);
    taskInput.value = '';
    taskDesc.value = '';

    deleteButton.addEventListener('click', (e) => {
        tasksContainer.removeChild(e.target.closest('.task'));
        saveTasks();
     
    });

    saveTasks();
    
    
 
});




window.addEventListener('click', () => {
    updateTaskCount()
});

clearTasksButton.addEventListener('click', () => {
    tasksContainer.querySelectorAll('.task').forEach(task => {
        tasksContainer.removeChild(task);
    });
    saveTasks();
    localStorage.removeItem('tasks');
    updateTaskCount()
});


function updateTaskCount() {
    const taskElements = tasksContainer.querySelectorAll('.task');
    taskCount.textContent = taskElements.length;
}






 



