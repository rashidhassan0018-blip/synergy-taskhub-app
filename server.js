const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initial In-Memory Task Data Store (Simulating Database)
let tasks = [
  {
    id: "task-1",
    title: "Implement JWT Authentication & Refresh Tokens",
    category: "Backend",
    priority: "high",
    status: "done",
    assignee: "Mohd Rashid Ansari",
    dueDate: "2026-08-20"
  },
  {
    id: "task-2",
    title: "Design Responsive Kanban Board & Drag States",
    category: "Frontend",
    priority: "high",
    status: "in-progress",
    assignee: "Mohd Rashid Ansari",
    dueDate: "2026-08-22"
  },
  {
    id: "task-3",
    title: "Optimize MongoDB Aggregate Queries & Indexing",
    category: "Database",
    priority: "medium",
    status: "review",
    assignee: "Mohd Rashid Ansari",
    dueDate: "2026-08-25"
  },
  {
    id: "task-4",
    title: "Setup CI/CD Pipeline & Automated Tests",
    category: "DevOps",
    priority: "low",
    status: "todo",
    assignee: "Mohd Rashid Ansari",
    dueDate: "2026-08-28"
  },
  {
    id: "task-5",
    title: "Refactor API Middleware & Rate Limiter",
    category: "Backend",
    priority: "medium",
    status: "todo",
    assignee: "Mohd Rashid Ansari",
    dueDate: "2026-08-30"
  }
];

// ==========================================
// REST API Endpoints
// ==========================================

// 1. GET /api/tasks - Retrieve all tasks
app.get('/api/tasks', (req, res) => {
  const { status, category, search } = req.query;
  let filtered = [...tasks];

  if (status && status !== 'all') {
    filtered = filtered.filter(t => t.status === status);
  }
  if (category && category !== 'all') {
    filtered = filtered.filter(t => t.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(q) || 
      t.assignee.toLowerCase().includes(q)
    );
  }

  res.status(200).json({
    success: true,
    count: filtered.length,
    data: filtered
  });
});

// 2. GET /api/stats - Workspace statistics
app.get('/api/stats', (req, res) => {
  const total = tasks.length;
  const todo = tasks.filter(t => t.status === 'todo').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const review = tasks.filter(t => t.status === 'review').length;
  const done = tasks.filter(t => t.status === 'done').length;
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;

  res.status(200).json({
    success: true,
    data: {
      total,
      todo,
      inProgress,
      review,
      done,
      completionRate
    }
  });
});

// 3. POST /api/tasks - Create a new task
app.post('/api/tasks', (req, res) => {
  const { title, category, priority, status, assignee, dueDate } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Task title is required'
    });
  }

  const newTask = {
    id: `task-${Date.now()}`,
    title: title.trim(),
    category: category || 'General',
    priority: priority || 'medium',
    status: status || 'todo',
    assignee: assignee || 'Mohd Rashid Ansari',
    dueDate: dueDate || new Date().toISOString().split('T')[0]
  };

  tasks.unshift(newTask);

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: newTask
  });
});

// 4. PUT /api/tasks/:id - Update task status or details
app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  tasks[index] = { ...tasks[index], ...req.body, id };

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: tasks[index]
  });
});

// 5. DELETE /api/tasks/:id - Remove task
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== id);

  if (tasks.length === initialLength) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully'
  });
});

// Catch-all route to serve the Single Page App
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Synergy TaskHub running at http://localhost:${PORT}`);
  });
}

module.exports = app;
