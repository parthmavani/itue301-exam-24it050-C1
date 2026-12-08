# SwiftParcel — Courier Booking & Tracking System

**Course:** ITUE301 · Open-Book Practical Examination (B.Tech. Semester 5, AY 2026-27)  
**Set:** SET A  
**Tech Stack:** React (Vite) + Express.js + MongoDB (Mongoose) + `jsonwebtoken`, `bcrypt`, `node-cache`, Node.js `events`

## Project Structure

```
SwiftParcel/
├── backend/       # Express.js REST API, Mongoose models, middleware, events & cache
├── frontend/      # React (Vite) SPA with routing, AuthContext, and lazy-loaded AgentPanel
└── README.md
```

## Setup & Run Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas)

### Backend
```bash
cd backend
cp .env.example .env   # Configure MONGO_URI, JWT_SECRET, PORT
npm install
npm start              # or: node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

*Measurement tables (bundle size, cache response times), Richardson Maturity Model level, and scaling analysis will be added upon completing Tasks 2, 3, and 5.*
