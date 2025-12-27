document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const taskForm = document.getElementById('taskForm');
    const taskTitleInput = document.getElementById('taskTitle');
    const taskDescInput = document.getElementById('taskDesc');
    const taskContainer = document.getElementById('taskContainer');
    const taskCount = document.getElementById('taskCount');
    const emptyMessage = document.getElementById('emptyMessage');
    
    // Initialize tasks array from localStorage or empty array
    let tasks = JSON.parse(localStorage.getItem('studentTasks')) || [];
    
    // Initialize the app
    updateTaskList();
    updateTaskCount();
    
    // Form submit event
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get input values
        const title = taskTitleInput.value.trim();
        const description = taskDescInput.value.trim();
        
        if (!title) {
            alert('Please enter a task title!');
            taskTitleInput.focus();
            return;
        }
        
        // Create task object
        const task = {
            id: Date.now(), // Simple unique ID using timestamp
            title: title,
            description: description,
            createdAt: new Date().toISOString()
        };
        
        // Add to tasks array
        tasks.push(task);
        
        // Save to localStorage
        saveTasksToStorage();
        
        // Update UI
        updateTaskList();
        updateTaskCount();
        
        // Reset form
        taskForm.reset();
        taskTitleInput.focus();
        
        // Show visual feedback
        showNotification('Task added successfully!');
    });
    
    // Function to delete a task
    function deleteTask(taskId) {
        // Filter out the task with matching ID
        tasks = tasks.filter(task => task.id !== taskId);
        
        // Save to localStorage
        saveTasksToStorage();
        
        // Update UI
        updateTaskList();
        updateTaskCount();
        
        // Show notification
        showNotification('Task deleted!');
    }
    
    // Function to save tasks to localStorage
    function saveTasksToStorage() {
        localStorage.setItem('studentTasks', JSON.stringify(tasks));
    }
    
    // Function to update the task list UI
    function updateTaskList() {
        // Clear the container
        taskContainer.innerHTML = '';
        
        // Show empty message if no tasks
        if (tasks.length === 0) {
            taskContainer.appendChild(emptyMessage);
            emptyMessage.style.display = 'block';
            return;
        }
        
        // Hide empty message
        emptyMessage.style.display = 'none';
        
        // Create and append task items
        tasks.forEach(task => {
            const taskElement = document.createElement('div');
            taskElement.className = 'task-item';
            taskElement.innerHTML = `
                <div class="task-title">${escapeHtml(task.title)}</div>
                ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
                <button class="delete-btn" data-id="${task.id}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            
            taskContainer.appendChild(taskElement);
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const taskId = parseInt(this.getAttribute('data-id'));
                if (confirm('Are you sure you want to delete this task?')) {
                    deleteTask(taskId);
                }
            });
        });
    }
    
    // Function to update the task count
    function updateTaskCount() {
        const count = tasks.length;
        taskCount.textContent = `(${count})`;
        
        // Update empty message text
        if (count === 0) {
            emptyMessage.textContent = 'No tasks yet. Add your first task!';
        }
    }
    
    // Function to show notification
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #00b894;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        
        // Add animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out forwards';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Simple function to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Bonus: Add sample tasks if empty
    if (tasks.length === 0) {
        const sampleTasks = [
            {
                id: 1,
                title: "Complete math assignment",
                description: "Chapter 5, exercises 1-10",
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                title: "Read programming book",
                description: "JavaScript: The Good Parts, pages 50-100",
                createdAt: new Date().toISOString()
            }
        ];
        
        // Ask user if they want sample tasks
        if (confirm('Would you like to add some sample tasks to get started?')) {
            tasks = sampleTasks;
            saveTasksToStorage();
            updateTaskList();
            updateTaskCount();
            showNotification('Sample tasks added!');
        }
    }
});