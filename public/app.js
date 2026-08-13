// ==========================================
// Synergy TaskHub - Reactive Client Engine
// ==========================================

let currentTasks = [];
let activeCategory = 'all';
let currentSearch = '';

// DOM Elements
const colTodo = document.getElementById('colTodo');
const colInProgress = document.getElementById('colInProgress');
const colReview = document.getElementById('colReview');
const colDone = document.getElementById('colDone');

const countTodo = document.getElementById('countTodo');
const countInProgress = document.getElementById('countInProgress');
const countReview = document.getElementById('countReview');
const countDone = document.getElementById('countDone');

const statTotal = document.getElementById('statTotal');
const statInProgress = document.getElementById('statInProgress');
const statReview = document.getElementById('statReview');
const statCompletion = document.getElementById('statCompletion');
const progressFill = document.getElementById('progressFill');

const searchInput = document.getElementById('searchInput');
const categoryChips = document.querySelectorAll('.filter-chip');

// Modal Elements
const taskModal = document.getElementById('taskModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const createTaskForm = document.getElementById('createTaskForm');

// ==========================================
// API Interaction Functions
// ==========================================

// Fetch tasks from REST API
async function fetchTasks() {
  try {
    const params = new URLSearchParams();
    if (activeCategory !== 'all') params.append('category', activeCategory);
    if (currentSearch) params.append('search', currentSearch);

    const res = await fetch(`/api/tasks?${params.toString()}`);
    const result = await res.json();

    if (result.success) {
      currentTasks = result.data;
      renderBoard();
      updateStats();
    }
  } catch (err) {
    console.warn('Using offline data fallback:', err);
  }
}

// Create new task via POST /api/tasks
async function createTask(taskData) {
  try {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    });
    const result = await res.json();
    if (result.success) {
      fetchTasks();
      closeModal();
    }
  } catch (err) {
    console.error('Error creating task:', err);
  }
}

// Update task status via PUT /api/tasks/:id
async function updateTaskStatus(taskId, nextStatus) {
  try {
    await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus })
    });
    fetchTasks();
  } catch (err) {
    console.error('Error updating task:', err);
  }
}

// Delete task via DELETE /api/tasks/:id
async function deleteTask(taskId) {
  if (!confirm('Are you sure you want to delete this task?')) return;
  try {
    await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
    fetchTasks();
  } catch (err) {
    console.error('Error deleting task:', err);
  }
}

// ==========================================
// Board Rendering Logic
// ==========================================

function renderBoard() {
  // Clear columns
  colTodo.innerHTML = '';
  colInProgress.innerHTML = '';
  colReview.innerHTML = '';
  colDone.innerHTML = '';

  let counts = { todo: 0, 'in-progress': 0, review: 0, done: 0 };

  currentTasks.forEach(task => {
    counts[task.status] = (counts[task.status] || 0) + 1;
    const cardEl = createCardElement(task);

    if (task.status === 'todo') colTodo.appendChild(cardEl);
    else if (task.status === 'in-progress') colInProgress.appendChild(cardEl);
    else if (task.status === 'review') colReview.appendChild(cardEl);
    else if (task.status === 'done') colDone.appendChild(cardEl);
  });

  // Update column counters
  countTodo.textContent = counts.todo;
  countInProgress.textContent = counts['in-progress'];
  countReview.textContent = counts.review;
  countDone.textContent = counts.done;
}

function createCardElement(task) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.id = `card-${task.id}`;

  const nextStatusMap = {
    'todo': 'in-progress',
    'in-progress': 'review',
    'review': 'done',
    'done': 'todo'
  };

  const nextActionLabels = {
    'todo': '▶ Start',
    'in-progress': '🔍 Review',
    'review': '✓ Complete',
    'done': '↺ Reset'
  };

  card.innerHTML = `
    <div class="card-top-row">
      <span class="task-category-tag">${task.category}</span>
      <span class="priority-pill priority-${task.priority}">${task.priority}</span>
    </div>
    <div class="task-title">${escapeHTML(task.title)}</div>
    <div class="card-footer-row">
      <span>📅 ${task.dueDate || 'No date'}</span>
      <div class="task-actions">
        <button class="btn-icon-action" title="Move to next stage" onclick="updateTaskStatus('${task.id}', '${nextStatusMap[task.status]}')">
          ${nextActionLabels[task.status]}
        </button>
        <button class="btn-icon-action btn-icon-delete" title="Delete Task" onclick="deleteTask('${task.id}')">
          ✕
        </button>
      </div>
    </div>
  `;

  return card;
}

function updateStats() {
  const total = currentTasks.length;
  const inProgress = currentTasks.filter(t => t.status === 'in-progress').length;
  const review = currentTasks.filter(t => t.status === 'review').length;
  const done = currentTasks.filter(t => t.status === 'done').length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  statTotal.textContent = total;
  statInProgress.textContent = inProgress;
  statReview.textContent = review;
  statCompletion.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// ==========================================
// Modal & Filter Event Listeners
// ==========================================

function openModal() {
  taskModal.classList.add('active');
  document.getElementById('taskTitle').focus();
}

function closeModal() {
  taskModal.classList.remove('active');
  createTaskForm.reset();
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

taskModal.addEventListener('click', (e) => {
  if (e.target === taskModal) closeModal();
});

createTaskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('taskTitle').value;
  const category = document.getElementById('taskCategory').value;
  const priority = document.getElementById('taskPriority').value;
  const status = document.getElementById('taskStatus').value;
  const dueDate = document.getElementById('taskDueDate').value;

  createTask({ title, category, priority, status, dueDate });
});

// Category Filter Chips
categoryChips.forEach(chip => {
  chip.addEventListener('click', () => {
    categoryChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeCategory = chip.getAttribute('data-category');
    fetchTasks();
  });
});

// Search input debouncing
let searchTimeout;
searchInput.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    currentSearch = e.target.value.trim();
    fetchTasks();
  }, 250);
});

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  fetchTasks();
});
