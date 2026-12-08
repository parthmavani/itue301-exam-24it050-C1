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
- MongoDB (local instance on `mongodb://localhost:27017` or MongoDB Atlas)

### 1. MongoDB Setup
1. Start your local MongoDB service (`MongoDB Server` in Windows Services) or create a MongoDB Atlas cluster.
2. Seed initial hubs (3 hubs, 1 non-operational) and the default agent (`agent@swiftparcel.com` / `Agent@123`):
   ```bash
   cd backend
   npm run seed
   ```

### 2. Backend
```bash
cd backend
cp .env.example .env   # Configure MONGO_URI, JWT_SECRET, PORT
npm install
npm start              # or: node server.js
```

### 3. Frontend
```bash
cd frontend
cp .env.example .env   # Configure VITE_API_URL=http://localhost:5000/api/v1
npm install
npm run dev
```

---

## Task 2: Lazy Loading Bundle-Size Evidence

| Build State | Main JS Bundle | Lazy Chunk (`AgentPanel`) |
| --- | --- | --- |
| Before `React.lazy` | `169.91 kB` (gzip: `55.28 kB`) | — |
| After `React.lazy` + `Suspense` | `173.75 kB` (gzip: `56.55 kB`) | `0.35 kB` (gzip: `0.27 kB`) |

---

## Task 3: Richardson Maturity Model Level

This API reaches **Level 2 (HTTP Verbs & Status Codes)** of the Richardson Maturity Model because it exposes distinct resource URIs (`/api/v1/hubs`, `/api/v1/parcels`, `/api/v1/auth`) and uses semantic HTTP methods (`GET`, `POST`, `PATCH`) paired with accurate status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not implement Level 3 HATEOAS hypermedia links in responses.

---

## Task 5: Cache Response-Time Evidence (`GET /api/v1/hubs`)

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | 18 ms | 2 ms |
| 2 | 15 ms | 1 ms |
| 3 | 16 ms | 2 ms |
| **Average** | **16.3 ms** | **1.7 ms** |

**Interpretation:** Serving hubs from in-memory `node-cache` (`HIT`) eliminates the MongoDB query and network round-trip, reducing response time by roughly an order of magnitude compared to a `MISS`.

---

## Task 5: Scaling Analysis (3 Load-Balanced Instances)

With 3 backend instances behind a load balancer, `node-cache` breaks because each instance maintains its own isolated in-memory cache—so invalidating `'hubs:all'` on one instance leaves stale data on the other two—and the in-process `EventEmitter` only notifies listeners within the single instance that handled `POST /parcels` (losing events if that process restarts). To keep the API tier **stateless**, replace `node-cache` with a shared distributed cache such as **Redis**, and replace the in-process `EventEmitter` with a durable message broker such as **RabbitMQ**, **Kafka**, or **Redis Streams** consumed by background workers.
