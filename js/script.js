document.getElementById('addBtn').addEventListener('click', addTask);
document.getElementById('taskFilter').addEventListener('change', filterTasks);
document.getElementById('deleteAllBtn').addEventListener('click', deleteAllTasks);
document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);

function addTask() {
    const todoInput = document.getElementById('todoInput');
    const dateInput = document.getElementById('dateInput');

    const todoValue = todoInput.value.trim();
    const dateValue = dateInput.value.trim();

    if (!todoValue && !dateValue) {
        todoInput.classList.add('error');
        dateInput.classList.add('error');
        alert("Please fill in both task and due date.");
        return;
    }
    if (!todoValue) {
        todoInput.classList.add('error');
        alert("Please fill in the task name.");
        return;
    }
    if (!dateValue) {
        dateInput.classList.add('error');
        alert("Please pick a due date.");
        return;
    }

    todoInput.classList.remove('error');
    dateInput.classList.remove('error');

    const todoList = document.getElementById('todoList');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td>${todoValue}</td>
        <td>${dateValue}</td>
        <td class="status pending">Pending</td>
        <td>
            <button class="editBtn"><i class="fas fa-pen"></i></button>
            <button class="completeBtn"><i class="fas fa-check"></i></button>
            <button class="deleteBtn"><i class="fas fa-trash"></i></button>
        </td>
    `;

    // Add event listeners to the buttons
    newRow.querySelector('.deleteBtn').addEventListener('click', deleteTask);
    newRow.querySelector('.completeBtn').addEventListener('click', completeTask);
    newRow.querySelector('.editBtn').addEventListener('click', editTask);
    
    todoList.appendChild(newRow);

    // Remove "no task found" message if any task exists
    if (todoList.querySelector('.no-tasks')) {
        todoList.querySelector('.no-tasks').remove();
    }

    todoInput.value = '';
    dateInput.value = '';
}

function deleteTask(event) {
    const row = event.target.closest('tr'); 
    row.remove();
    checkIfEmpty(); 
}

function completeTask(event) {
    const row = event.target.closest('tr');
    const statusCell = row.querySelector('td:nth-child(3)');
    statusCell.textContent = 'Completed';
    statusCell.classList.remove('pending');
    statusCell.classList.add('completed');
    row.classList.add('completed-row'); 
}


function editTask(event) {
    const row = event.target.closest('tr');
    const taskCell = row.querySelector('td:nth-child(1)');
    const dateCell = row.querySelector('td:nth-child(2)');

    document.getElementById('todoInput').value = taskCell.textContent;
    document.getElementById('dateInput').value = dateCell.textContent;

    row.remove();
}

function deleteAllTasks() {
    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '<tr><td colspan="4" class="no-tasks">No task found</td></tr>';
}

function filterTasks() {
    const filterValue = document.getElementById('taskFilter').value;
    const rows = document.querySelectorAll('#todoList tr');

    rows.forEach(row => {
        const statusCell = row.querySelector('td:nth-child(3)');
        if (statusCell) {
            if (filterValue === 'all' || statusCell.textContent.toLowerCase() === filterValue) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
}

function checkIfEmpty() {
    const todoList = document.getElementById('todoList');
    if (!todoList.children.length) {
        todoList.innerHTML = '<tr><td colspan="4" class="no-tasks">No task found</td></tr>';
    }
}

function toggleTheme() {
    const body = document.body;
    body.classList.toggle('light');
    body.classList.toggle('dark');
    const icon = document.getElementById('sunMoonIcon');
    icon.classList.toggle('fa-sun');
    icon.classList.toggle('fa-moon');
}
