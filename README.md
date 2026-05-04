# Online Quiz Web Application (MERN)

Full-stack Online Quiz app with JWT auth, role-based access, quiz attempts, instant scoring, and admin quiz management.

## Tech Stack

- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt
- Frontend: React (Vite), Tailwind CSS, React Router, Axios, React Hot Toast

## Folder Structure

- `backend/` - Express MVC API
- `frontend/` - React application

## Setup

### 1) Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB (local or Atlas)

### 2) Backend

1. Copy `backend/.env.example` to `backend/.env`
2. Update values in `backend/.env`
3. Run:

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

### 3) Frontend

1. Copy `frontend/.env.example` to `frontend/.env`
2. Run:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Quiz
- `GET /api/quizzes` (protected)
- `GET /api/quizzes/admin` (admin)
- `POST /api/quizzes` (admin)
- `PUT /api/quizzes/:id` (admin)
- `DELETE /api/quizzes/:id` (admin)

### Results
- `POST /api/results/submit` (protected)
- `GET /api/results/mine` (protected)
- `GET /api/results/leaderboard` (protected)

## Feature Notes

- Password hashing with bcrypt
- JWT token-based auth + protected routes
- Admin/User role separation
- Timer-based quiz submission (2 minutes)
- Dashboard with attempts and leaderboard
- Responsive modern UI with Tailwind
