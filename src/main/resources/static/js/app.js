const API_URL = '/api/tasks';

document.addEventListener('DOMContentLoaded', function() {
    fetchTasks();
    document.getElementById('taskForm').addEventListener('submit', handleFormSubmit);
});

function resetForm() {
    document.getElementById('taskId').value = '';
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    document.getElementById('status').value = 'EN_COURS';
    document.getElementById('submitBtn').textContent = 'Ajouter';
}

async function fetchTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();
        displayTasks(tasks);
    } catch (error) {
        console.error('Erreur lors du chargement des tâches:', error);
    }
}

function displayTasks(tasks) {
    const tbody = document.getElementById('tasksTableBody');
    tbody.innerHTML = '';

    tasks.forEach(task => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${task.id}</td>
            <td>${task.title}</td>
            <td>${task.description || ''}</td>
            <td>${task.status === 'EN_COURS' ? 'En cours' : 'Terminé'}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editTask(${task.id})">Modifier</button>
                <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Supprimer</button>
                ${task.status === 'EN_COURS' ? `<button class="btn btn-sm btn-success" onclick="markAsCompleted(${task.id})">Terminer</button>` : ''}
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function handleFormSubmit(event) {
    event.preventDefault();

    const id = document.getElementById('taskId').value;
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const status = document.getElementById('status').value;

    const taskData = { title, description, status };
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskData)
        });

        if (response.ok) {
            resetForm();
            fetchTasks();
        } else {
            alert('Erreur lors de la sauvegarde');
        }
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function editTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const task = await response.json();

        document.getElementById('taskId').value = task.id;
        document.getElementById('title').value = task.title;
        document.getElementById('description').value = task.description || '';
        document.getElementById('status').value = task.status;
        document.getElementById('submitBtn').textContent = 'Modifier';
    } catch (error) {
        console.error('Erreur lors du chargement de la tâche:', error);
    }
}

async function deleteTask(id) {
    if (!confirm('Supprimer cette tâche ?')) return;
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (response.ok) {
            fetchTasks();
        } else {
            alert('Erreur lors de la suppression');
        }
    } catch (error) {
        console.error('Erreur:', error);
    }
}

async function markAsCompleted(id) {
    try {
        const response = await fetch(`${API_URL}/${id}/complete`, { method: 'PATCH' });
        if (response.ok) {
            fetchTasks();
        } else {
            alert('Erreur lors du marquage comme terminé');
        }
    } catch (error) {
        console.error('Erreur:', error);
    }
}