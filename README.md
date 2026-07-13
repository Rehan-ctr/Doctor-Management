# 🏥 Doctor Management System

A full-stack Doctor Management System built with **React**, **Express.js**, and **MongoDB**.

## 👥 Team

| Role | Name | Branch |
|---|---|---|
| **F1** — Backend Developer | _TBD_ | `f1/*` |
| **F2** — Frontend Developer | _TBD_ | `f2/*` |
| **F3** — Full-Stack (Modules) | _TBD_ | `f3/*` |

## 🛠️ Tech Stack

- **Frontend**: React (Vite), React Router, Axios
- **Backend**: Express.js, Mongoose, JWT, Bcrypt
- **Database**: MongoDB
- **File Upload**: Multer, Sharp
- **Notifications**: Nodemailer, SMS (Mock), WhatsApp (Mock)

## 📦 Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- Git

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/Doctor-Management.git
cd Doctor-Management
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env     # Edit .env with your values
npm install
npm run dev              # Starts on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev              # Starts on http://localhost:5173
```

## 🔀 Git Workflow

1. Always work on your own branch (`f1/feature-name`, `f2/feature-name`, `f3/feature-name`)
2. Push your branch and create a Pull Request to `dev`
3. Get at least 1 review before merging
4. Never push directly to `main`

```bash
# Create your branch
git checkout -b f1/auth-api

# After making changes
git add .
git commit -m "feat: add login API"
git push origin f1/auth-api

# Then create a PR on GitHub
```

## 📋 API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login | No |
| POST | `/api/auth/refresh` | Refresh JWT token | No |
| GET | `/api/auth/me` | Get current user | Yes |
| POST | `/api/auth/logout` | Logout | Yes |

### File Upload
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/upload/image` | Upload image (auto-compressed) | Yes |
| POST | `/api/upload/pdf` | Upload PDF | Yes |
| GET | `/api/upload/:id` | Preview/Download file | Yes |
| DELETE | `/api/upload/:id` | Delete file | Yes |

## 📁 Project Structure

```
Doctor-Management/
├── backend/
│   ├── config/         # DB connection
│   ├── middleware/      # Auth, Upload middleware
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── services/       # Email, SMS, WhatsApp
│   ├── uploads/        # Uploaded files
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/           # React app (coming soon)
└── README.md
```

## 📄 License

ISC
