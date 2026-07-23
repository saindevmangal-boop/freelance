# FreelanceFlow

A B2B SaaS project management tool for freelancers. Consolidates client management,
project/task tracking, time tracking, and invoice generation into a single dashboard.

Stack: **MongoDB + Express + React (Vite) + Node.js (MERN)**

## Data model
Client → Project → Tasks (one-to-many relationships)
Time Tracking (hours) × Project Hourly Rate = Invoice Amount

## Folder structure
```
freelanceflow/
├── backend/
│   ├── config/db.js
│   ├── models/          User, Client, Project, Task, TimeEntry, Invoice
│   ├── controllers/      business logic per resource
│   ├── routes/           Express routers per resource
│   ├── middleware/       auth (JWT), error handler
│   ├── utils/            token + PDF invoice generator
│   ├── invoices/         generated PDF invoices (gitignored)
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/axios.js        axios instance w/ JWT interceptor
    │   ├── context/AuthContext.jsx
    │   ├── components/         Navbar, PrivateRoute
    │   └── pages/               Login, Register, Dashboard, Clients,
    │                            Projects, ProjectDetail, TimeTracker, Invoices
    └── index.html
```

## Setup

### 1. Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI and JWT_SECRET
npm run dev          # starts on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
# edit .env if your API isn't on localhost:5000
npm run dev          # starts on http://localhost:5173
```

### 4. Use it
1. Open http://localhost:5173, register an account.
2. Add a Client.
3. Create a Project for that client with an hourly rate.
4. Add Tasks and move them through To Do → In Progress → Done.
5. Log time entries against the project in the Time Tracker.
6. Generate an Invoice from a project's unbilled hours (Time × Rate = Amount),
   then download it as a PDF.

## API overview
| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Log in, get JWT |
| GET/PUT | /api/auth/me | View/update profile |
| GET/POST | /api/clients | List / create clients |
| GET/PUT/DELETE | /api/clients/:id | Read / update / delete client |
| GET/POST | /api/projects | List / create projects |
| GET/PUT/DELETE | /api/projects/:id | Read / update / delete project |
| GET/POST | /api/tasks | List (filter by ?project=) / create tasks |
| PUT/DELETE | /api/tasks/:id | Update / delete task |
| GET/POST | /api/time-entries | List / log time |
| PUT/DELETE | /api/time-entries/:id | Update / delete entry |
| POST | /api/invoices/generate | Generate invoice from unbilled hours |
| GET | /api/invoices | List invoices |
| GET | /api/invoices/:id | Get one invoice |
| PUT | /api/invoices/:id/status | draft / sent / paid |
| GET | /api/invoices/:id/pdf | Download invoice PDF |

All routes except register/login require `Authorization: Bearer <token>`.
