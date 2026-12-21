# BoardLink

BoardLink is an MCA project designed to provide remote browser access to physical microcontroller development boards.

**Task 1 scope:** Initial development environment and basic working skeleton only (no hardware control yet).

## Technology Stack

- **Frontend:** React (`19.3.1`), Vite (`6.4.6`), Tailwind CSS (`4.3.5` with `@tailwindcss/vite`)
- **Backend:** Node.js, Express (`5.3.0`), CORS (`2.8.6`), Helmet (`8.3.1`), dotenv (`16.6.1`)
- **Database:** MongoDB (official Node.js driver `mongodb` `7.10.1`)
- **Testing & Code Quality:** Node.js built-in test runner (`node:test`), ESLint (`9.39.5`)
- **Containers:** Docker & Docker Compose (Node.js 22 LTS Alpine backend image, `mongo:7` database image)

> **React version note:** React 14 is not an official React release. This project uses the stable React `19.3.1` release.

## Required Software

- Node.js (v20+ recommended; tested on `v26.15.1`)
- npm (tested on `11.21.3`)
- MongoDB (local installation **or** Docker Desktop)
- Docker & Docker Compose (optional, for containerized development)

## Project Structure

```text
BoardLink/
├── .github/
│   └── pull_request_template.md
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js
│   │   ├── utils/
│   │   │   └── health.js
│   │   └── server.js
│   ├── tests/
│   │   ├── config.test.js
│   │   └── health.test.js
│   ├── .env.example
│   ├── eslint.config.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── config/
│   │   │   └── appConfig.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .dockerignore
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile
└── README.md
```

## Installation

Install dependencies separately inside `backend/` and `frontend/`:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Environment Variables

Copy the example files to `.env` if they do not already exist (never commit `.env` files to Git):

- **Backend (`backend/.env`):**
  ```env
  NODE_ENV=development
  PORT=5000
  FRONTEND_URL=http://localhost:5173
  MONGODB_URI=mongodb://127.0.0.1:27017/boardlink
  ```
- **Frontend (`frontend/.env`):**
  ```env
  VITE_API_URL=http://localhost:5000
  ```

> Never put database credentials, passwords, or private keys in `frontend/.env` (`VITE_` variables are visible in the browser).

## Running the Project Locally

### Option 1: Using Local MongoDB

1. Start your local MongoDB service (listening on `127.0.0.1:27017`).
2. Start the backend API:
   ```bash
   cd backend
   npm run dev
   ```
3. In a second terminal, start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

### Option 2: Using Docker Compose (MongoDB + Backend)

```bash
docker compose up -d --build
```

Check running containers and logs:

```bash
docker compose ps
docker compose logs -f
```

Stop containers (keeps MongoDB volume data safe):

```bash
docker compose down
```

> **Note:** If a local MongoDB service is already running on port `27017`, stop that local service first before running `docker compose up -d --build` to avoid a port conflict.

## API Endpoints

| Method | Endpoint | Success Response | Error Response |
| --- | --- | --- | --- |
| `GET` | `/api/health` | `200` `{ "status": "ok", "service": "BoardLink API" }` | — |
| `GET` | `/api/db-health` | `200` `{ "status": "ok", "database": "connected" }` | `503` `{ "status": "error", "database": "disconnected", "message": "Database connection is currently unavailable." }` |

## Running Tests & Linting

```bash
# Backend unit tests (no running MongoDB needed)
cd backend
npm test

# Backend ESLint check
npm run lint

# Frontend ESLint check and production build
cd ../frontend
npm run lint
npm run build
```

## Security Basics Included

- CORS restricted to `FRONTEND_URL`
- Helmet security headers enabled
- `X-Powered-By` header disabled
- JSON request body size limited to `10kb`
- Environment variables validated at startup
- `.env` and secret files ignored via `.gitignore` and `.dockerignore`
- MongoDB port bound to `127.0.0.1:27017` only in `docker-compose.yml`
- Safe error responses without stack traces
- ESLint checks for common code issues (note: ESLint alone does not guarantee full security)

## Known Limitations (Task 1)

- No physical microcontroller communication or hardware control yet.
- No user authentication or authorization yet.
- Sample boards on the dashboard are placeholders.
- GitHub repository and Pull Request #1 are not created automatically (to be uploaded manually).
## Development Status

Task 1: Initial Development Environment Setup

- React frontend initialized with Vite and Tailwind CSS.
- Express backend API configured.
- MongoDB connection configured.
- Docker development environment prepared.
- Environment variables and security headers configured.
- Unit tests and linting checks added.
- Initial project structure committed to the develop branch.

Current Status: Development environment is running successfully.
