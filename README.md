# 🚀 CRM Dashboard

A full-stack Customer Relationship Management (CRM) application to manage contacts, track customer information, and monitor business activity through a dashboard.

## 🌐 Live Demo

- **Frontend:** https://crm-dashboard-phi-indol.vercel.app/

## ✨ Features

- 📊 Dashboard with customer statistics
- 👥 Add, view, edit, and delete contacts
- 🔍 Search and filter contacts
- 🏷️ Manage contact statuses
- 🗄️ PostgreSQL database integration
- 🔗 REST API integration
- 📱 Responsive user interface

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, TypeScript
- **Database:** Neon PostgreSQL
- **Deployment:** Vercel, Render, Neon

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API and database health |
| GET | `/api/contacts` | Retrieve contacts |
| GET | `/api/contacts/:id` | Retrieve a contact |
| POST | `/api/contacts` | Create a contact |
| PUT | `/api/contacts/:id` | Update a contact |
| DELETE | `/api/contacts/:id` | Delete a contact |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Dillipoosalingan2205/CRM.git
cd CRM
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create `.env` files for the backend and frontend.

**Backend — `backend/.env`**

```env
DATABASE_URL=your_neon_database_url
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
PORT=5000
```

**Frontend — `frontend/.env`**

```env
VITE_API_URL=http://localhost:5000/api
```

Replace the database URL with your own Neon PostgreSQL connection string. Never upload real credentials or `.env` files to GitHub.

### 4. Start the application

Run these commands in separate terminals from the project root.

**Backend**
```bash
npm --prefix backend run dev
```

**Frontend**
```bash
npm --prefix frontend run dev
```

Open the local frontend URL shown in your terminal.

## 🔒 Security

- Environment variables for sensitive configuration
- Private database credentials
- CORS configuration for permitted frontend origins

## 👨‍💻 Author

**Dillipoosalingan**

---

⭐ If you find this project useful, consider giving the repository a star.
