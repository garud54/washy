# 🧺 Washy — Smart Laundry Tracking System

> A production-ready, role-based laundry tracking web application for student dormitories and campus facilities.

![Washy](https://img.shields.io/badge/Washy-Smart%20Laundry-2563eb?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMnM0LjQ4IDEwIDEwIDEwIDEwLTQuNDggMTAtMTBTMTcuNTIgMiAxMiAyem0tMSAxNC4zNEw3IDEyLjM0bDEuNDEtMS40MUwxMSAxMy41MmwuNTktLjU5VjE2LjM0em01LTUuNjhsLTEuNDEgMS40MUwxMyA5LjY2VjYuMzRsMy4zNCAzLjMyeiIvPjwvc3ZnPg==)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)

---

## 📖 Overview

**Washy** solves the common problem of students not knowing when their laundry is done. It provides a smart tracking dashboard where laundry staff can manage entries.

---

## 👥 User Roles

| Role | Access |
|------|--------|
| 👑 **Admin** | Full access — manage records, customers, employees, bags, update status |
| 👨‍🔧 **Employee** | Limited access — add new laundry entries, view records (read-only) |


## ✨ Features

### Core
- 🔐 **Role-Based Authentication** — Login, protected routes, auto-redirect by role
- 📋 **Laundry Records** — Add, view, search, filter by status, sort by date
- 🏷️ **Bag Management** — Track available/assigned bags, prevent duplicate assignments
- 🧑‍💼 **Customer Management** — Add and manage student profiles
- 👨‍🔧 **Employee Management** — Admin can add/delete employee accounts

### UI/UX
- 📊 Admin Dashboard with collapsible sidebar + stats cards
- 🔍 Searchable, filterable, sortable record table with a modern, responsive filter toolbar
- 📱 Fully responsive — desktop, tablet, mobile
	- Filter options toolbar is now always in a single horizontal line, with improved spacing, appearance, and mobile-friendly design
- 🎨 Clean, modern design with soft shadows and card layout
- 🔔 Toast notifications for all actions
- ⚡ Smooth animations and transitions

---

## 🗂️ Project Structure

```
washy/
├── client/                      # React + Vite frontend
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx             # App entry + data seed
│       ├── App.jsx              # Router + ToastContext
│       ├── routes/
│       │   ├── Login.jsx        # Login page
│       │   ├── AdminDashboard.jsx
│       │   └── EmployeeDashboard.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── LaundryForm.jsx
│       │   ├── RecordTable.jsx   # Responsive, modern filter toolbar
│       │   ├── EmployeeManager.jsx
│       │   ├── CustomerManager.jsx
│       │   ├── BagManager.jsx
│       │   └── Toast.jsx
│       ├── utils/
│       │   ├── storage.js       # localStorage CRUD
│       │   ├── validation.js    # Form validation
│       │   └── auth.js          # Login/session helpers
│       └── styles/
│           └── styles.css        # Enhanced toolbar and UI 
└── README.md
```

---

## 🚀 Installation & Running

### Prerequisites
- Node.js v18+
- npm v9+
---

### 1. Clone / Navigate to the project

```bash
cd washy
```

### 2. Install Frontend

```bash
cd ../client
npm install
```
---

## ▶️ Running the Application


```bash
cd client
npm run dev
```

Frontend runs at: `http://localhost:5173`


---

## 💾 Data Storage

All data is stored in the browser's **localStorage** as JSON arrays:

| Key | Description |
|-----|-------------|
| `washy_users` | User accounts (admin + employees) |
| `washy_customers` | Student/customer profiles |
| `washy_bags` | Laundry bag inventory |
| `washy_records` | Laundry entries with status |

> **Note:** Data persists across page refreshes but is browser-local. For multi-device use, a real database would be required.

---

## 🚧 Future Improvements

- [ ] Real database (PostgreSQL / MongoDB)
- [ ] JWT-based authentication
- [ ] QR code scanning for bag identification
- [ ] Laundry history per student
- [ ] Analytics dashboard with charts
- [ ] PWA support for offline use
- [ ] Multi-location support
- [ ] Email notification on new entry and laundry completion

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite 5 |
| Routing | React Router DOM v6 |
| Styling | Vanilla CSS (custom design system) |
| Storage | Browser localStorage |

---

## 📄 License

MIT © Washy Team
