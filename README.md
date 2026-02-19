# Netflix-inspired Frontend (React + Vite)

Netflix-style frontend demo with:
- React (Vite)
- Tailwind CSS
- React Router
- Axios + OMDB integration
- Frontend-only auth (localStorage)

## Prerequisites

Install **Node.js (LTS)** so `node`/`npm` are available in your terminal.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment variables:

- `.env` (already included in this workspace)

```bash
VITE_OMDB_API_KEY=e4a1db81
```

3. Start dev server:

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Routes

- `/login`
- `/signup`
- `/home` (protected)
- `/movie/:id` (protected)

## Notes on Authentication

This project intentionally implements **frontend-only** authentication:
- Stores the user credentials in `localStorage` (`nf_user`)
- Stores a fake auth token in `localStorage` (`nf_token`)
- Protects routes via `ProtectedRoute`

For a real production app, replace this with server-backed auth (sessions/JWT, hashing, secure storage).

