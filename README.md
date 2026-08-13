# ⚡ Synergy TaskHub — Full Stack Cloud Workspace & Kanban Web App

<div align="center">

  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/REST_API-FF6C37?style=for-the-badge&logo=postman&logoColor=white" alt="REST API" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5_&_CSS3-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5 & CSS3" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />

  <p align="center">
    A scalable, full-stack productivity & task collaboration application featuring real-time Kanban workflows, RESTful API architecture, reactive statistics, and category search.
  </p>

</div>

---

## 🌟 Key Features

- 📋 **Interactive Kanban Workflow:** Manage tasks across 4 dynamic states (`To Do`, `In Progress`, `In Review`, `Completed`).
- ⚡ **RESTful API Backend:** Built with **Node.js & Express.js** providing full CRUD capabilities with validation and status code standard compliance.
- 🔍 **Live Search & Category Filtering:** Instant debounced search across task titles and filtering by tech tags (`Frontend`, `Backend`, `Database`, `DevOps`).
- 📊 **Dynamic Workspace Analytics:** Auto-calculated active task counts, completion rate percentage, and sprint progress indicators.
- 🎨 **Modern Dark Mode SaaS Aesthetic:** Built with CSS Custom Properties, sleek card elevation, glowing status indicators, and responsive flex/grid layouts.
- 📱 **100% Mobile Responsive:** Adapts from desktop multi-column board views down to single-column phone interfaces.

---

## 🛠️ Tech Stack & Architecture

```text
┌─────────────────────────────────────────────────────────┐
│                     Client (Browser)                    │
│   • Semantic HTML5 + Responsive SaaS CSS Theme          │
│   • Reactive JavaScript API Client (Fetch, DOM Engine)   │
└────────────────────────────┬────────────────────────────┘
                             │ HTTP Requests (JSON)
┌────────────────────────────▼────────────────────────────┐
│                  Server (Node.js & Express)             │
│   • RESTful Routes (/api/tasks, /api/stats)             │
│   • Input Validation & Error Handling Middleware        │
│   • In-Memory / MongoDB Data Schema Store               │
└─────────────────────────────────────────────────────────┘
```

---

## 📡 REST API Documentation

| Method | Endpoint | Description | Request Body / Query | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/tasks` | Retrieve all tasks with optional filters | `?category=frontend&search=jwt` | `200 OK` |
| **GET** | `/api/stats` | Get workspace metrics and completion rate | None | `200 OK` |
| **POST** | `/api/tasks` | Create a new task | `{ "title", "category", "priority", "status" }` | `201 Created` |
| **PUT** | `/api/tasks/:id` | Update task details or move status | `{ "status": "in-progress" }` | `200 OK` |
| **DELETE** | `/api/tasks/:id` | Delete a task from workspace | None | `200 OK` |

---

## 📂 Project Structure

```text
synergy-taskhub-app/
├── server.js          # Express.js REST API server & static file host
├── package.json       # Node.js dependencies & run scripts
├── public/            # Client-side web application
│   ├── index.html     # Semantic single-page application structure
│   ├── style.css      # SaaS design tokens, grid & Kanban styling
│   └── app.js         # Reactive API controller & DOM event handler
├── .gitignore         # Git ignore configuration
└── README.md          # Comprehensive project documentation
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v16 or higher).

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone git@github.com:rashidhassan0018-blip/synergy-taskhub-app.git
   cd synergy-taskhub-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the application:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   Navigate to 👉 `http://localhost:3000` in your web browser.

---

## 📬 Author & Connect

- **Developer:** Mohd Rashid Ansari
- **Role:** Full Stack Developer
- **Email:** [rashidhassan0018@gmail.com](mailto:rashidhassan0018@gmail.com)
- **GitHub:** [@rashidhassan0018-blip](https://github.com/rashidhassan0018-blip)
- **Live Portfolio:** [https://rashidhassan0018-blip.github.io/wordpress-frontend-portfolio/](https://rashidhassan0018-blip.github.io/wordpress-frontend-portfolio/)
