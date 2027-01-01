# Madhu's Phonics & Handwriting — Modern Full-Stack Redesign

A modern, animation-rich full-stack web application redesign for **[madhusphonics.com](https://madhusphonics.com/)** built with **React + Vite + Tailwind CSS + Framer Motion** on the frontend and **Node.js + Express** on the backend, using the academy's real photography, videos, programs, founder story, and verified parent testimonials.

## Tech Stack
- **Frontend (`client/`)**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend (`server/`)**: Node.js, Express, Helmet, CORS, JSON-backed persistence (`server/data/store.json`)

## Running Locally

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Start Backend & Frontend (Development)
Run in two terminals:
```bash
# Terminal 1 — Node.js Express API (port 5050)
npm run dev:server

# Terminal 2 — React Vite Dev Server (port 5173, proxies /api -> 5050)
npm run dev:client
```

### 3. Production Build & Single-Server Run
```bash
npm run build
npm start
```
Then open **http://localhost:5050** — the Node.js server serves both the REST API and the production React bundle.

## API Endpoints
- `GET /api/health` — Health check
- `GET /api/content` — Bootstraps academy info, stats, programs, handwriting samples, gallery, videos, and testimonials
- `GET /api/programs` — Programs list (supports `?category=`)
- `GET /api/gallery` — Gallery photos (supports `?category=`)
- `GET /api/testimonials` & `POST /api/testimonials` — View and submit parent reviews
- `GET /api/inquiries` & `POST /api/inquiries` — Book a Free Assessment / Contact form submissions
