let tasks = [];
let currentEditId = null;
let taskToDeleteId = null;

let taskTitleInput, taskDescInput, addBtn, updateBtn, cancelBtn;
let pendingList, completedList, searchInput;
let deleteModal, confirmDeleteBtn, cancelDeleteBtn;

document.addEventListener('DOMContentLoaded', () => {
    taskTitleInput = document.getElementById('taskTitle');
    taskDescInput = document.getElementById('taskDesc');
    addBtn = document.getElementById('addBtn');
    updateBtn = document.getElementById('updateBtn');
    cancelBtn = document.getElementById('cancelBtn');
    pendingList = document.getElementById('pendingList');
    completedList = document.getElementById('completedList');
    searchInput = document.getElementById('searchInput');
    deleteModal = document.getElementById('deleteModal');
    confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    cancelDeleteBtn = document.getElementById('cancelDeleteBtn');

    if (searchInput) {
        searchInput.addEventListener('input', renderTasks);
    }

    if (taskTitleInput) {
        taskTitleInput.addEventListener('input', () => {
            const titleControl = taskTitleInput.parentElement;
            if (titleControl && titleControl.classList.contains('error')) {
                titleControl.classList.remove('error');
            }
        });
        taskTitleInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !currentEditId) addTask();
        });
    }

    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', confirmDeleteAction);
    }

    if (cancelDeleteBtn) {
        cancelDeleteBtn.addEventListener('click', closeModal);
    }

    if (deleteModal) {
        deleteModal.addEventListener('click', (e) => {
            if (e.target === deleteModal) {
                closeModal();
            }
        });
    }

    loadFromLocalStorage();
    renderTasks();
    
    console.log('Sistema de Tarefas inicializado corretamente.');
});

function confirmDeleteAction() {
    if (taskToDeleteId) {
        tasks = tasks.filter(t => t.id !== taskToDeleteId);
        
        if (currentEditId === taskToDeleteId) {
            cancelEdit();
        }
        
        renderTasks();
        saveToLocalStorage();
        taskToDeleteId = null;
    }
    closeModal();
}

function closeModal() {
    if (deleteModal) {
        deleteModal.classList.remove('active');
        setTimeout(() => {
            taskToDeleteId = null;
        }, 300);
    }
}

function deleteTask(id) {
    taskToDeleteId = id;
    if (deleteModal) {
        deleteModal.classList.add('active');
    } else {
        if (confirm('Tem certeza que deseja excluir?')) {
            taskToDeleteId = id;
            confirmDeleteAction();
        }
    }
}

function addTask() {
    if (!taskTitleInput) return;

    const title = taskTitleInput.value.trim();
    const description = taskDescInput ? taskDescInput.value.trim() : '';
    const titleControl = taskTitleInput.parentElement;

    if (title === '') {
        if (titleControl) titleControl.classList.add('error');
        taskTitleInput.focus();
        return;
    } else {
        if (titleControl) titleControl.classList.remove('error');
    }

    const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        completed: false
    };

    tasks.push(newTask);
    clearInputs();
    renderTasks();
    saveToLocalStorage();
}

function renderTasks() {
    if (!pendingList || !completedList) return;

    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    
    pendingList.innerHTML = '';
    completedList.innerHTML = '';

    const tasksToRender = tasks.filter(task => 
        (task.title && task.title.toLowerCase().includes(searchTerm)) || 
        (task.description && task.description.toLowerCase().includes(searchTerm))
    );

    if (tasksToRender.length === 0) {
        if (searchTerm === '') {
             pendingList.innerHTML = '<li style="text-align: center; color: #777; padding: 20px;">Nenhuma tarefa adicionada ainda.</li>';
        } else {
             pendingList.innerHTML = '<li style="text-align: center; color: #777; padding: 20px;">Nenhuma tarefa encontrada na busca.</li>';
        }
        return;
    }

    const pendingTasks = tasksToRender.filter(t => !t.completed);
    const completedTasks = tasksToRender.filter(t => t.completed);

    if (pendingTasks.length === 0 && searchTerm === '') {
        pendingList.innerHTML = '<li style="text-align: center; color: #777; padding: 20px;">Nenhuma tarefa pendente.</li>';
    } else {
        pendingTasks.forEach(task => {
            pendingList.appendChild(createTaskElement(task));
        });
    }

    if (completedTasks.length === 0 && searchTerm === '') {
        completedList.innerHTML = '<li style="text-align: center; color: #777; padding: 20px;">Nenhuma tarefa concluída.</li>';
    } else {
        completedTasks.forEach(task => {
            completedList.appendChild(createTaskElement(task));
        });
    }
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    
    li.innerHTML = `
        <div class="task-content">
            <div class="task-info">
                <h3>${escapeHtml(task.title)}</h3>
                ${task.description ? `<p>${escapeHtml(task.description)}</p>` : ''}
            </div>
        </div>
        <div class="task-actions">
            <button class="action-btn complete-btn" onclick="toggleComplete(${task.id})" title="${task.completed ? 'Marcar como pendente' : 'Concluir tarefa'}">
                <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
            </button>
            <button class="action-btn edit-btn" onclick="prepareEdit(${task.id})" title="Editar">
                <i class="fas fa-edit"></i>
            </button>
            <button class="action-btn delete-btn" onclick="deleteTask(${task.id})" title="Excluir">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `;
    return li;
}

function prepareEdit(id) {
    const task = tasks.find(t => t.id === id);
    if (task && taskTitleInput && taskDescInput) {
        currentEditId = id;
        taskTitleInput.value = task.title;
        taskDescInput.value = task.description;
        
        if (addBtn) addBtn.style.display = 'none';
        if (updateBtn) updateBtn.style.display = 'inline-flex';
        if (cancelBtn) cancelBtn.style.display = 'inline-flex';
        
        taskTitleInput.focus();
    }
}

function updateTask() {
    if (!currentEditId || !taskTitleInput) return;

    const title = taskTitleInput.value.trim();
    const description = taskDescInput ? taskDescInput.value.trim() : '';
    const titleControl = taskTitleInput.parentElement;

    if (title === '') {
        if (titleControl) titleControl.classList.add('error');
        taskTitleInput.focus();
        return;
    } else {
        if (titleControl) titleControl.classList.remove('error');
    }

    const taskIndex = tasks.findIndex(t => t.id === currentEditId);
    if (taskIndex !== -1) {
        tasks[taskIndex].title = title;
        tasks[taskIndex].description = description;
        
        cancelEdit();
        renderTasks();
        saveToLocalStorage();
    }
}

function cancelEdit() {
    currentEditId = null;
    clearInputs();
    
    if (taskTitleInput) {
        const titleControl = taskTitleInput.parentElement;
        if (titleControl) titleControl.classList.remove('error');
    }

    if (addBtn) addBtn.style.display = 'inline-flex';
    if (updateBtn) updateBtn.style.display = 'none';
    if (cancelBtn) cancelBtn.style.display = 'none';
}

function toggleComplete(id) {
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        renderTasks();
        saveToLocalStorage();
    }
}

function clearInputs() {
    if (taskTitleInput) taskTitleInput.value = '';
    if (taskDescInput) taskDescInput.value = '';
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadFromLocalStorage() {
    try {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
            const parsed = JSON.parse(storedTasks);
            if (Array.isArray(parsed)) {
                tasks = parsed.map(t => ({
                    ...t, 
                    completed: !!t.completed
                }));
            } else {
                tasks = [];
            }
        } else {
            tasks = [];
        }
    } catch (e) {
        console.error('Erro ao carregar do localStorage', e);
        tasks = [];
    }
}
