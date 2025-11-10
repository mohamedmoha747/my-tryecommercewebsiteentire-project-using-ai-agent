TechBazaar - MERN eCommerce Starter

Folders:
- backend: Express + MongoDB API
- frontend: Vite + React + Tailwind frontend

Quickstart

1. Backend
   cd backend
   copy .env.example to .env and fill values
   npm install
   npm run dev

2. Frontend
   cd frontend
   npm install
   create .env with VITE_API_URL=http://localhost:5000/api
   npm run dev

Deployment
- Backend: Render or Railway (set MONGO_URI and JWT_SECRET)
- Frontend: Vercel or Netlify (set VITE_API_URL env)
- DB: MongoDB Atlas

