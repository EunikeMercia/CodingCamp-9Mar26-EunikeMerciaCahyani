// Personal Dashboard - Main Application
// Single-file vanilla JavaScript implementation

// Storage Utility Module
const Storage = {
    /**
     * Check if localStorage is available and functional
     * @returns {boolean} true if localStorage can be used
     */
    isAvailable() {
        try {
            const testKey = '__storage_test__';
            localStorage.setItem(testKey, 'test');
            localStorage.removeItem(testKey);
            return true;
        } catch (e) {
            // SecurityError, QuotaExceededError, or other storage errors
            return false;
        }
    },

    /**
     * Get and parse JSON data from localStorage
     * @param {string} key - The localStorage key
     * @returns {any|null} Parsed JSON data or null if not found/invalid
     */
    get(key) {
        if (!this.isAvailable()) {
            return null;
        }

        try {
            const item = localStorage.getItem(key);
            if (item === null) {
                return null;
            }
            return JSON.parse(item);
        } catch (e) {
            // JSON parsing error or storage error
            console.warn(`Failed to parse localStorage item "${key}":`, e);
            return null;
        }
    },

    /**
     * Serialize and store data in localStorage
     * @param {string} key - The localStorage key
     * @param {any} value - The value to store (will be JSON.stringify'd)
     * @returns {boolean} true if successful, false on error
     */
    set(key, value) {
        if (!this.isAvailable()) {
            return false;
        }

        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            // QuotaExceededError, SecurityError, or other storage errors
            console.warn(`Failed to store localStorage item "${key}":`, e);
            return false;
        }
    },

    /**
     * Show storage warning banner if storage is unavailable
     * Covers all preference keys including new enhancement features
     */
    showWarningIfUnavailable() {
        if (!this.isAvailable()) {
            const warningElement = document.getElementById('storage-warning');
            if (warningElement) {
                // Enhanced warning message that covers all preference keys
                warningElement.innerHTML = `
                    ⚠️ Local storage is unavailable. Your data will not be saved between sessions.
                    <br><small>This affects: tasks, links, theme preference, timer duration, and task sorting.</small>
                `;
                warningElement.classList.remove('hidden');
            }
        }
    }
};

// Greeting Module
const Greeting = {
    /**
     * Get appropriate greeting based on hour (0-23)
     * @param {number} hour - Hour in 24-hour format (0-23)
     * @returns {string} Appropriate greeting message
     */
    getGreeting(hour) {
        if (hour >= 5 && hour <= 11) {
            return "Good morning";
        } else if (hour >= 12 && hour <= 17) {
            return "Good afternoon";
        } else if (hour >= 18 && hour <= 21) {
            return "Good evening";
        } else {
            return "Good night";
        }
    },

    /**
     * Format time as HH:MM
     * @param {Date} date - Date object
     * @returns {string} Time in HH:MM format
     */
    formatTime(date) {
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    },

    /**
     * Format date as "Weekday, Month DD, YYYY"
     * @param {Date} date - Date object
     * @returns {string} Formatted date string
     */
    formatDate(date) {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return date.toLocaleDateString('en-US', options);
    },

    /**
     * Update the greeting display with current time, date, and message
     */
    render() {
        const now = new Date();
        const timeElement = document.getElementById('greeting-time');
        const dateElement = document.getElementById('greeting-date');
        const messageElement = document.getElementById('greeting-message');

        if (timeElement) {
            timeElement.textContent = this.formatTime(now);
        }
        if (dateElement) {
            dateElement.textContent = this.formatDate(now);
        }
        if (messageElement) {
            messageElement.textContent = this.getGreeting(now.getHours());
        }
    },

    /**
     * Initialize the greeting component
     */
    init() {
        // Initial render
        this.render();

        // Set up interval to update every minute, aligned to the next minute boundary
        const now = new Date();
        const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();
        
        // First timeout to align to the next minute
        setTimeout(() => {
            this.render();
            // Then set up regular interval every 60 seconds
            setInterval(() => {
                this.render();
            }, 60000);
        }, msUntilNextMinute);
    }
};
// Timer Module
const Timer = {
    // Storage key for timer duration preference
    DURATION_KEY: 'dashboard-timer-duration',

    // Timer state - held in memory only (not persisted)
    state: {
        remaining: 1500, // 25 minutes in seconds
        running: false,
        intervalId: null,
        customDuration: 25 // Custom duration in minutes
    },

    /**
     * Initialize the timer component
     */
    init() {
        // Load custom duration from localStorage
        this.loadDuration();

        // Bind button events
        const startBtn = document.getElementById('timer-start');
        const stopBtn = document.getElementById('timer-stop');
        const resetBtn = document.getElementById('timer-reset');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.start());
        }
        if (stopBtn) {
            stopBtn.addEventListener('click', () => this.stop());
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.reset());
        }

        // Bind timer settings events
        const durationInput = document.getElementById('timer-duration-input');
        if (durationInput) {
            durationInput.addEventListener('input', (e) => this.handleDurationInput(e));
            durationInput.addEventListener('blur', () => this.applyDuration());
            durationInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.target.blur();
                }
            });
        }

        // Initial render
        this.render();
        this.renderSettings();
    },

    /**
     * Start the countdown timer
     */
    start() {
        if (!this.state.running && this.state.remaining > 0) {
            this.state.running = true;
            this.state.intervalId = setInterval(() => this.tick(), 1000);
        }
    },

    /**
     * Stop/pause the countdown timer
     */
    stop() {
        if (this.state.running) {
            this.state.running = false;
            if (this.state.intervalId) {
                clearInterval(this.state.intervalId);
                this.state.intervalId = null;
            }
        }
    },

    /**
     * Reset the timer to custom duration and stop counting
     */
    reset() {
        this.stop();
        this.state.remaining = this.state.customDuration * 60; // Convert minutes to seconds
        this.render();
    },

    /**
     * Timer tick function - decrements remaining time
     */
    tick() {
        if (this.state.remaining > 0) {
            this.state.remaining--;
            this.render();

            // Stop automatically when countdown reaches 00:00
            if (this.state.remaining === 0) {
                this.stop();
                this.notify();
            }
        }
    },

    /**
     * Render the timer display in MM:SS format
     */
    render() {
        const displayElement = document.getElementById('timer-display');
        if (displayElement) {
            const minutes = Math.floor(this.state.remaining / 60);
            const seconds = this.state.remaining % 60;
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            displayElement.textContent = timeString;
        }
    },

    /**
     * Show visible notification when timer reaches 00:00
     */
    notify() {
        const notificationElement = document.getElementById('timer-notification');
        if (notificationElement) {
            notificationElement.textContent = '🎉 Time\'s up! Your focus session is complete.';
            notificationElement.classList.remove('hidden');

            // Hide notification after 5 seconds
            setTimeout(() => {
                notificationElement.classList.add('hidden');
            }, 5000);
        }
    },

    /**
     * Handle duration input changes with validation
     * @param {Event} e - Input event
     */
    handleDurationInput(e) {
        const value = parseInt(e.target.value);
        const errorElement = document.getElementById('timer-duration-error');
        
        // Clear previous error
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.add('hidden');
        }

        // Validate range (1-120 minutes)
        if (isNaN(value) || value < 1 || value > 120) {
            if (errorElement) {
                errorElement.textContent = 'Duration must be between 1 and 120 minutes';
                errorElement.classList.remove('hidden');
            }
            e.target.classList.add('invalid');
        } else {
            e.target.classList.remove('invalid');
        }
    },

    /**
     * Apply the duration setting from input
     */
    applyDuration() {
        const durationInput = document.getElementById('timer-duration-input');
        if (!durationInput) return;

        const value = parseInt(durationInput.value);
        
        // Only apply if valid
        if (!isNaN(value) && value >= 1 && value <= 120) {
            this.setCustomDuration(value);
        } else {
            // Reset to current custom duration if invalid
            durationInput.value = this.state.customDuration;
            durationInput.classList.remove('invalid');
            const errorElement = document.getElementById('timer-duration-error');
            if (errorElement) {
                errorElement.classList.add('hidden');
            }
        }
    },

    /**
     * Set custom timer duration
     * @param {number} minutes - Duration in minutes (1-120)
     */
    setCustomDuration(minutes) {
        if (minutes >= 1 && minutes <= 120) {
            this.state.customDuration = minutes;
            
            // If timer is not running, update the remaining time
            if (!this.state.running) {
                this.state.remaining = minutes * 60;
                this.render();
            }
            
            this.saveDuration();
            this.renderSettings();
        }
    },

    /**
     * Render the timer settings UI
     */
    renderSettings() {
        const durationInput = document.getElementById('timer-duration-input');
        if (durationInput) {
            durationInput.value = this.state.customDuration;
        }
    },

    /**
     * Save custom duration to localStorage
     */
    saveDuration() {
        Storage.set(this.DURATION_KEY, this.state.customDuration);
    },

    /**
     * Load custom duration from localStorage
     */
    loadDuration() {
        const savedDuration = Storage.get(this.DURATION_KEY);
        if (typeof savedDuration === 'number' && savedDuration >= 1 && savedDuration <= 120) {
            this.state.customDuration = savedDuration;
        } else {
            // Default to 25 minutes if no preference exists (Requirement 2.8)
            this.state.customDuration = 25;
        }
        
        // Set initial remaining time to custom duration
        this.state.remaining = this.state.customDuration * 60;
    }
};
// TaskList Module
const TaskList = {
    // Storage key for tasks
    TASKS_KEY: 'pd_tasks',
    // Storage key for task sort preference
    SORT_KEY: 'dashboard-task-sort',

    // In-memory task array
    tasks: [],
    // Current sort order
    currentSort: 'creation',

    /**
     * Initialize the task list component
     */
    init() {
        // Load tasks from localStorage
        this.load();
        // Load sort preference from localStorage
        this.loadSortPreference();

        // Bind form submission event
        const taskForm = document.getElementById('task-form');
        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = document.getElementById('task-input');
                if (input && input.value.trim()) {
                    this.addTask(input.value.trim());
                    input.value = '';
                } else if (input) {
                    // Keep input focused when empty text is submitted
                    input.focus();
                }
            });
        }

        // Bind sort dropdown event
        const sortSelect = document.getElementById('task-sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.setSortOrder(e.target.value);
            });
        }

        // Initial render
        this.renderList();
        this.renderSortUI();
    },

    /**
     * Add a new task
     * @param {string} text - Task description (non-empty, trimmed)
     */
    addTask(text) {
        if (!text || !text.trim()) {
            return; // Don't add empty tasks
        }

        const task = {
            id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
            description: text.trim(),
            completed: false,
            createdAt: Date.now()
        };

        this.tasks.push(task);
        this.save();
        this.renderList(); // This will apply current sort order
    },

    /**
     * Edit an existing task
     * @param {string} id - Task ID
     * @param {string} text - New description
     */
    editTask(id, text) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            if (text && text.trim()) {
                task.description = text.trim();
                this.save();
                this.renderList(); // This will apply current sort order
            } else {
                // Discard changes if empty text, just re-render to exit edit mode
                this.renderList();
            }
        }
    },

    /**
     * Toggle task completion state
     * @param {string} id - Task ID
     */
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.save();
            this.renderList(); // This will apply current sort order
        }
    },

    /**
     * Delete a task
     * @param {string} id - Task ID
     */
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.save();
        this.renderList(); // This will apply current sort order
    },

    /**
     * Save tasks to localStorage
     */
    save() {
        Storage.set(this.TASKS_KEY, this.tasks);
    },

    /**
     * Load tasks from localStorage
     */
    load() {
        const savedTasks = Storage.get(this.TASKS_KEY);
        this.tasks = Array.isArray(savedTasks) ? savedTasks : [];
    },

    /**
     * Set the sort order and apply it
     * @param {string} sortOrder - Sort order ('creation', 'alphabetical', 'completed-first', 'incomplete-first')
     */
    setSortOrder(sortOrder) {
        const validSorts = ['creation', 'alphabetical', 'completed-first', 'incomplete-first'];
        if (validSorts.includes(sortOrder)) {
            this.currentSort = sortOrder;
            this.saveSortPreference();
            this.renderList();
        }
    },

    /**
     * Get sorted tasks based on current sort order
     * @returns {Array} Sorted copy of tasks array
     */
    getSortedTasks() {
        const tasksCopy = [...this.tasks];
        
        switch (this.currentSort) {
            case 'alphabetical':
                return tasksCopy.sort((a, b) => 
                    a.description.toLowerCase().localeCompare(b.description.toLowerCase())
                );
            
            case 'completed-first':
                return tasksCopy.sort((a, b) => {
                    if (a.completed === b.completed) {
                        // If same completion status, maintain creation order
                        return a.createdAt - b.createdAt;
                    }
                    // Completed tasks first (true > false)
                    return b.completed - a.completed;
                });
            
            case 'incomplete-first':
                return tasksCopy.sort((a, b) => {
                    if (a.completed === b.completed) {
                        // If same completion status, maintain creation order
                        return a.createdAt - b.createdAt;
                    }
                    // Incomplete tasks first (false < true)
                    return a.completed - b.completed;
                });
            
            case 'creation':
            default:
                // Creation order - sort by createdAt timestamp
                return tasksCopy.sort((a, b) => a.createdAt - b.createdAt);
        }
    },

    /**
     * Save sort preference to localStorage
     */
    saveSortPreference() {
        Storage.set(this.SORT_KEY, this.currentSort);
    },

    /**
     * Load sort preference from localStorage
     */
    loadSortPreference() {
        const savedSort = Storage.get(this.SORT_KEY);
        const validSorts = ['creation', 'alphabetical', 'completed-first', 'incomplete-first'];
        
        if (validSorts.includes(savedSort)) {
            this.currentSort = savedSort;
        } else {
            // Default to creation order if no preference exists (Requirement 3.9)
            this.currentSort = 'creation';
        }
    },

    /**
     * Render the sort UI to match current sort order
     */
    renderSortUI() {
        const sortSelect = document.getElementById('task-sort-select');
        if (sortSelect) {
            sortSelect.value = this.currentSort;
        }
    },

    /**
     * Render the task list DOM from current state
     */
    renderList() {
        const tasksContainer = document.getElementById('tasks');
        if (!tasksContainer) return;

        // Clear existing tasks
        tasksContainer.innerHTML = '';

        // Get sorted tasks based on current sort order
        const sortedTasks = this.getSortedTasks();

        // Render each task
        sortedTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task ${task.completed ? 'completed' : ''}`;
            li.dataset.taskId = task.id;

            li.innerHTML = `
                <div class="task-content">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                    <span class="task-description">${this.escapeHtml(task.description)}</span>
                </div>
                <div class="task-actions">
                    <button class="task-edit" title="Edit task">✏️</button>
                    <button class="task-delete" title="Delete task">🗑️</button>
                </div>
            `;

            // Bind events
            const checkbox = li.querySelector('.task-checkbox');
            const editBtn = li.querySelector('.task-edit');
            const deleteBtn = li.querySelector('.task-delete');

            if (checkbox) {
                checkbox.addEventListener('change', () => this.toggleTask(task.id));
            }

            if (editBtn) {
                editBtn.addEventListener('click', () => this.startEdit(task.id, li));
            }

            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => this.deleteTask(task.id));
            }

            tasksContainer.appendChild(li);
        });
    },

    /**
     * Start editing a task inline
     * @param {string} id - Task ID
     * @param {HTMLElement} li - Task list item element
     */
    startEdit(id, li) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        const descriptionSpan = li.querySelector('.task-description');
        if (!descriptionSpan) return;

        // Replace description with input field
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'task-edit-input';
        input.value = task.description;
        input.addEventListener('blur', () => this.finishEdit(id, input.value));
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                input.blur();
            } else if (e.key === 'Escape') {
                this.renderList(); // Cancel edit
            }
        });

        descriptionSpan.replaceWith(input);
        input.focus();
        input.select();
    },

    /**
     * Finish editing a task
     * @param {string} id - Task ID
     * @param {string} newText - New description
     */
    finishEdit(id, newText) {
        this.editTask(id, newText);
    },

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};


// LinkPanel Module
const LinkPanel = {
    // Storage key for links
    LINKS_KEY: 'pd_links',

    // In-memory links array
    links: [],

    /**
     * Initialize the link panel component
     */
    init() {
        // Load links from localStorage
        this.load();

        // Bind form submission event
        const linkForm = document.getElementById('link-form');
        if (linkForm) {
            linkForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const labelInput = document.getElementById('link-label');
                const urlInput = document.getElementById('link-url');
                
                if (labelInput && urlInput && 
                    labelInput.value.trim() && urlInput.value.trim()) {
                    this.addLink(labelInput.value.trim(), urlInput.value.trim());
                    labelInput.value = '';
                    urlInput.value = '';
                } else {
                    // Keep focus on first empty field
                    if (labelInput && !labelInput.value.trim()) {
                        labelInput.focus();
                    } else if (urlInput && !urlInput.value.trim()) {
                        urlInput.focus();
                    }
                }
            });
        }

        // Initial render
        this.renderList();
    },

    /**
     * Add a new link
     * @param {string} label - Link label (non-empty, trimmed)
     * @param {string} url - Link URL (non-empty, valid URL)
     */
    addLink(label, url) {
        if (!label || !label.trim() || !url || !url.trim()) {
            return; // Don't add empty links
        }

        // Validate URL
        try {
            new URL(url.trim());
        } catch (e) {
            console.warn('Invalid URL provided:', url);
            return; // Don't add invalid URLs
        }

        const link = {
            id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
            label: label.trim(),
            url: url.trim()
        };

        this.links.push(link);
        this.save();
        this.renderList();
    },

    /**
     * Delete a link
     * @param {string} id - Link ID
     */
    deleteLink(id) {
        this.links = this.links.filter(l => l.id !== id);
        this.save();
        this.renderList();
    },

    /**
     * Save links to localStorage
     */
    save() {
        Storage.set(this.LINKS_KEY, this.links);
    },

    /**
     * Load links from localStorage
     */
    load() {
        const savedLinks = Storage.get(this.LINKS_KEY);
        this.links = Array.isArray(savedLinks) ? savedLinks : [];
    },

    /**
     * Render the links list DOM from current state
     */
    renderList() {
        const linksContainer = document.getElementById('links');
        if (!linksContainer) return;

        // Clear existing links
        linksContainer.innerHTML = '';

        // Render each link
        this.links.forEach(link => {
            const linkItem = document.createElement('div');
            linkItem.className = 'link-item';
            linkItem.dataset.linkId = link.id;

            linkItem.innerHTML = `
                <button class="link-button" title="Open ${this.escapeHtml(link.url)}">${this.escapeHtml(link.label)}</button>
                <button class="link-delete" title="Delete link">×</button>
            `;

            // Bind events
            const linkButton = linkItem.querySelector('.link-button');
            const deleteButton = linkItem.querySelector('.link-delete');

            if (linkButton) {
                linkButton.addEventListener('click', () => {
                    window.open(link.url, '_blank');
                });
            }

            if (deleteButton) {
                deleteButton.addEventListener('click', () => this.deleteLink(link.id));
            }

            linksContainer.appendChild(linkItem);
        });
    },

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// Theme Module - Core theme state management and persistence
const Theme = {
    // Storage key for theme preference
    THEME_KEY: 'dashboard-theme',

    // Current theme state
    currentTheme: 'light',

    /**
     * Initialize the theme system
     */
    init() {
        this.loadTheme();
        this.applyTheme();
    },

    /**
     * Switch to the specified theme
     * @param {string} theme - Theme name ('light' or 'dark')
     */
    setTheme(theme) {
        if (theme === 'light' || theme === 'dark') {
            this.currentTheme = theme;
            this.applyTheme();
            this.saveTheme();
        }
    },

    /**
     * Toggle between light and dark themes
     */
    toggle() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.saveTheme();
    },

    /**
     * Get the current theme
     * @returns {string} Current theme ('light' or 'dark')
     */
    getCurrentTheme() {
        return this.currentTheme;
    },

    /**
     * Apply the current theme to the document
     */
    applyTheme() {
        const body = document.body;

        if (this.currentTheme === 'dark') {
            body.classList.add('dark-theme');
        } else {
            body.classList.remove('dark-theme');
        }
    },

    /**
     * Save theme preference to localStorage
     */
    saveTheme() {
        Storage.set(this.THEME_KEY, this.currentTheme);
    },

    /**
     * Load theme preference from localStorage
     */
    loadTheme() {
        const savedTheme = Storage.get(this.THEME_KEY);
        if (savedTheme === 'dark' || savedTheme === 'light') {
            this.currentTheme = savedTheme;
        } else {
            // Default to light theme if no preference exists (Requirement 1.7)
            this.currentTheme = 'light';
        }
    }
};

// ThemeToggle Module - UI component for theme switching
const ThemeToggle = {
    /**
     * Initialize the theme toggle component
     */
    init() {
        // Bind toggle button event
        const toggleBtn = document.getElementById('theme-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggle());
        }

        // Update UI to match current theme
        this.updateUI();
    },

    /**
     * Toggle between light and dark themes
     */
    toggle() {
        Theme.toggle();
        this.updateUI();
    },

    /**
     * Update the toggle button UI to reflect current theme
     */
    updateUI() {
        const toggleBtn = document.getElementById('theme-toggle');
        const toggleIcon = document.querySelector('.theme-toggle-icon');
        const currentTheme = Theme.getCurrentTheme();

        if (toggleBtn) {
            toggleBtn.setAttribute('aria-checked', currentTheme === 'dark' ? 'true' : 'false');
        }

        if (toggleIcon) {
            toggleIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
        }
    }
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize modules in the specified order:
    // Storage check → Theme → ThemeToggle → Greeting → Timer → TaskList → LinkPanel
    
    // 1. Storage check - show warning if storage is unavailable
    Storage.showWarningIfUnavailable();
    
    // 2. Initialize Theme module (core theme state management)
    Theme.init();
    
    // 3. Initialize ThemeToggle component (UI component for theme switching)
    ThemeToggle.init();
    
    // 4. Initialize Greeting component
    Greeting.init();
    
    // 5. Initialize Timer component
    Timer.init();
    
    // 6. Initialize TaskList component
    TaskList.init();
    
    // 7. Initialize LinkPanel component
    LinkPanel.init();
    
    console.log('Personal Dashboard initialized successfully');
});