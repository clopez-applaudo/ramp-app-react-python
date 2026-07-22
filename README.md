# DevTrack — React/Python Ramp-Up Skeleton App

A graduated skeleton application for transitioning from Vue3/PHP to React/Python.

See [PRD.md](PRD.md) for full requirements and learning objectives.

---

## Quick Start

> **💡 Tip:** For the easiest setup, use [Docker Compose](#docker-quick-start) to run the entire stack with one command.

### Option 1: Docker (Recommended)

See [Docker Quick Start](#docker-quick-start) below for running the app with Docker Compose.

### Option 2: Manual Setup

#### Backend

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

API docs available at: http://localhost:8000/docs

#### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

App available at: http://localhost:5173

---

## Docker Quick Start

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) (version 20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 2.0+)

### Running the Application

Start the entire stack (database, backend, and frontend):

```bash
docker-compose up
```

The application will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs

To run in detached mode (background):

```bash
docker-compose up -d
```

### First-Time Setup

On first run, initialize the database:

```bash
# Run database migrations
docker-compose exec backend alembic upgrade head
```

### Stopping the Application

```bash
# Stop containers (preserves data)
docker-compose stop

# Stop and remove containers (preserves data in volumes)
docker-compose down

# Stop, remove containers, and delete all data
docker-compose down -v
```

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```

### Running Tests in Docker

```bash
# Backend tests
docker-compose exec backend pytest -v

# Frontend tests
docker-compose exec frontend npm run test
```

### Rebuilding Containers

If you modify dependencies (`requirements.txt` or `package.json`):

```bash
docker-compose up --build
```

### Environment Variables

Create a `.env` file in the root directory to customize settings:

```env
# Database
POSTGRES_USER=devtrack
POSTGRES_PASSWORD=devtrack
POSTGRES_DB=devtrack

# Backend
SECRET_KEY=your-secret-key-here
CORS_ORIGINS=http://localhost:5173

# Frontend
VITE_PROXY_TARGET=http://backend:8000
```

### Docker Architecture

The Docker setup includes three services:

- **db:** PostgreSQL 16 database with persistent volume storage
- **backend:** FastAPI application with hot-reload enabled
- **frontend:** React/Vite development server with hot-reload enabled

All source code is mounted as volumes, so changes are reflected immediately without rebuilding.

---

## Running Tests

```bash
# Backend (from /backend directory, with venv active)
pytest -v

# Frontend (from /frontend directory)
npm run test
```

### Expected initial test results

| Suite | Expected | Notes |
|---|---|---|
| `test_auth.py` | ✅ All PASS | Level 0 — reference implementation |
| `test_projects.py` | ⚠️ 2/10 PASS | Level 1 — GET implemented; POST/PUT/DELETE are exercises |
| `test_tasks.py` | ❌ All FAIL | Level 2 — tests written, implementation is your exercise |
| `test_tags.py` | ➖ No tests | Level 3 — write tests first, then implement |
| `LoginForm.test.tsx` | ✅ All PASS | Level 0 — reference |
| `RegisterForm.test.tsx` | ✅ All PASS | Level 0 — reference |
| `ProjectList.test.tsx` | ✅ All PASS | Level 1 — mocked hooks |
| `ProjectForm.test.tsx` | ❌ Fail | Level 1 — form stub, implement the form |
| `TaskForm.test.tsx` | ❌ All FAIL | Level 2 — your exercise |
| `TaskList.test.tsx` | ❌ All FAIL | Level 2 — your exercise |

---

## Learning Path

Follow the exercises in priority order (see PRD.md §11):

1. **Exercise 1** — `useEffect` dependency array + AbortController (`Dashboard.tsx`)
2. **Exercise 2** — `useMemo` + `useCallback` (`TaskList.tsx` + `TagFilter.tsx`)
3. **Exercise 3** — Controlled forms with React Hook Form (`TaskForm.tsx`)
4. **Exercise 4** — FastAPI async + SQLAlchemy sessions (`routers/tasks.py`)
5. **Exercise 5** — pytest fixtures + conftest.py (`test_projects.py`)
6. **Exercise 6** — Pydantic v2 validators (`schemas/task.py`)

---

## Project Structure

```
ramp-app/
├── PRD.md              ← Full requirements + learning objectives
├── README.md           ← This file
├── backend/            ← FastAPI + Python
│   ├── app/            ← Application code
│   ├── tests/          ← pytest test suite
│   └── alembic/        ← DB migrations
└── frontend/           ← React + TypeScript + Vite
    └── src/
        ├── features/   ← Feature components + tests
        ├── hooks/      ← TanStack Query hooks
        ├── context/    ← React Context (AuthContext)
        ├── api/        ← Axios API calls
        └── store/      ← Zustand stores
```
