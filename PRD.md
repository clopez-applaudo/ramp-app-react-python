# PRD — DevTrack: React/Python Ramp-Up Skeleton Application

> **Purpose:** A skeleton task-management web application designed to help a Vue3/PHP developer
> refresh and solidify knowledge of the React + Python/FastAPI stack. Every feature maps to
> specific assessed topics from the transition scorecard. Requirements are fully documented;
> implementation is intentionally graduated — fully built in easy areas, empty-with-tests in
> harder areas — so the developer learns by completing real code with safety-net tests.

---

## Table of Contents

1. [Background](#1-background)
2. [Goals & Non-Goals](#2-goals--non-goals)
3. [Tech Stack](#3-tech-stack)
4. [Architecture](#4-architecture)
5. [Skeleton Implementation Levels](#5-skeleton-implementation-levels)
6. [TDD Convention](#6-tdd-convention)
7. [Feature Requirements](#7-feature-requirements)
   - [REQ-01 Auth](#req-01-authentication)
   - [REQ-02 Projects](#req-02-projects-crud)
   - [REQ-03 Tasks](#req-03-tasks-crud)
   - [REQ-04 Tags](#req-04-tags--labels)
   - [REQ-05 Dashboard](#req-05-dashboard--stats)
   - [REQ-06 User Profile](#req-06-user-profile)
8. [Data Model](#8-data-model)
9. [API Contract](#9-api-contract)
10. [File Structure](#10-file-structure)
11. [Priority Exercises](#11-priority-exercises-low-score-areas)
12. [Scope Exclusions](#12-scope-exclusions)
13. [Setup Checklist](#13-setup-checklist)

---

## 1. Background

This application provides a structured, hands-on learning vehicle where:

- **Reference code** (Level 0) is fully implemented to read, run, and understand.
- **Guided code** (Level 1) has working tests and partial implementation with `TODO` hints.
- **Test-first exercises** (Level 2) have complete test suites but empty implementations.
- **Spec-only modules** (Level 3) define requirements as comments/TODOs with no code yet.

### Key transition challenges addressed

| Vue3 Habit | React Equivalent | Addressed In |
|---|---|---|
| `ref()` / `reactive()` auto-tracking | `useState`, `useReducer`, manual deps | REQ-03, REQ-05 |
| `watchEffect` / `onMounted` | `useEffect` + cleanup + dep array | REQ-05 |
| `v-model` two-way binding | Controlled inputs + `onChange` | REQ-03 |
| `computed()` | `useMemo`, `useCallback` | REQ-04, REQ-05 |
| Pinia store | Zustand + TanStack Query | REQ-04, REQ-02 |
| `$emit` / props | Lifting state, callback props | REQ-03 |
| PHP synchronous code | Python async/await + asyncio | REQ-03, REQ-05 |
| PHP type coercion | Pydantic v2 strict validation | REQ-01, REQ-03 |
| PHPUnit setUp | pytest fixtures + conftest.py | All backend tests |
| Eloquent ORM | SQLAlchemy 2.0 async + Alembic | REQ-02, REQ-03 |

---

## 2. Goals & Non-Goals

### Goals

- Cover all major React hook patterns through real feature code.
- Cover FastAPI patterns: routing, Pydantic validation, JWT auth, `Depends()`, async queries.
- Cover pytest patterns: fixtures, conftest.py, parametrize, async tests, TestClient.
- Provide running tests from day one — the developer should be able to `pytest` and `vitest run`
  before writing a single line of implementation.
- Each exercise has a clear acceptance criterion tied to a passing test.

### Non-Goals

- Production-ready deployment configuration.
- Real-time features (WebSockets).
- File uploads.
- Internationalization.
- Mobile responsiveness.
- Role-based access control beyond "owner-only" resource access.

---

## 3. Tech Stack

### Frontend

| Layer | Technology | Vue3 Equivalent |
|---|---|---|
| Build | Vite 5 | Vite |
| Language | TypeScript 5 | TypeScript |
| Framework | React 18 | Vue 3 |
| Routing | React Router v6 | Vue Router |
| Server state | TanStack Query v5 | Pinia + async composables |
| Client state | Zustand 4 | Pinia |
| Forms | React Hook Form + Zod | VeeValidate + Zod |
| Styling | Tailwind CSS 3 | Tailwind CSS |
| Testing | Vitest + React Testing Library | Vitest + Vue Test Utils |
| HTTP client | Axios | Axios |

### Backend

| Layer | Technology | PHP Equivalent |
|---|---|---|
| Language | Python 3.12 | PHP 8.2 |
| Framework | FastAPI 0.111 | Laravel / Symfony |
| ORM | SQLAlchemy 2.0 (async) | Eloquent / Doctrine |
| Migrations | Alembic | Laravel migrations |
| Validation | Pydantic v2 | Laravel Form Requests |
| Auth | python-jose + passlib[bcrypt] | Laravel Sanctum / JWT |
| Testing | pytest + pytest-asyncio + httpx | PHPUnit |
| DB | SQLite (dev) / PostgreSQL (prod) | MySQL / PostgreSQL |
| Env config | pydantic-settings + python-dotenv | .env + config() |

---

## 4. Architecture

```mermaid
graph TB
    subgraph Frontend ["Frontend (React + TypeScript)"]
        Router["React Router v6<br/>Route Guards"]
        AuthCtx["AuthContext<br/>(useContext)"]
        TQ["TanStack Query<br/>Server State"]
        Zustand["Zustand Store<br/>Client State"]
        Components["Feature Components<br/>Projects / Tasks / Tags"]
    end

    subgraph Backend ["Backend (FastAPI + Python)"]
        Routes["FastAPI Routers<br/>auth / projects / tasks / tags"]
        Deps["Dependencies<br/>Depends() — DB session, current user"]
        Services["Service Layer<br/>Business logic"]
        Models["SQLAlchemy Models<br/>User / Project / Task / Tag"]
        DB["SQLite (dev)<br/>PostgreSQL (prod)"]
    end

    Router --> AuthCtx
    AuthCtx --> TQ
    TQ --> Routes
    Zustand --> Components
    Routes --> Deps
    Deps --> Services
    Services --> Models
    Models --> DB
```

### Request flow

```
Browser → React Router → AuthGuard → Component
       → useQuery/useMutation → axios → FastAPI router
       → Depends(get_db) + Depends(get_current_user)
       → Service function → SQLAlchemy AsyncSession → DB
       → Pydantic response schema → JSON → TanStack Query cache
       → React re-render
```

---

## 5. Skeleton Implementation Levels

| Level | Label | Tests | Implementation | Purpose |
|---|---|---|---|---|
| **0** | `[REFERENCE]` | Written & passing | Complete | Read and understand; run and debug |
| **1** | `[GUIDED]` | Written & passing | ~50% done + TODO hints | Complete the missing half |
| **2** | `[EXERCISE]` | Written, initially failing | Empty stubs only | Write implementation until tests pass |
| **3** | `[SPEC]` | Not yet written | TODO comments only | Write tests + implementation from spec |

Every source file includes a banner comment indicating its level. Example:

```python
# [LEVEL 1 - GUIDED] Projects router
# Tests: tests/test_projects.py (all passing against the reference router)
# TODO: Implement POST /projects and DELETE /projects/{id}
# Reference: See routers/auth.py for a complete example of how routers are structured.
```

---

## 6. TDD Convention

### Backend (pytest)

- Test files live in `backend/tests/`.
- Shared fixtures in `backend/tests/conftest.py` — provides: `async_client`, `db_session`,
  `test_user`, `auth_headers`, `test_project`.
- Async tests use `@pytest.mark.asyncio`.
- Every test function name follows: `test_<verb>_<resource>_<condition>`.
  - Example: `test_create_project_returns_201`, `test_get_tasks_requires_auth`.
- Parametrize is used for validation edge cases.
- Run: `pytest -v` from `backend/`.

### Frontend (Vitest + RTL)

- Test files colocated with components: `ComponentName.test.tsx`.
- Shared test utilities in `frontend/src/test-utils.tsx` — provides a custom `render` wrapper
  with `QueryClientProvider`, `MemoryRouter`, and `AuthContext`.
- Test naming: `it("should <expected behavior> when <condition>")`.
- Mocking: `vi.mock()` for API modules; `msw` handlers for HTTP mocking.
- Run: `vitest run` from `frontend/`.

---

## 7. Feature Requirements

---

### REQ-01: Authentication

**Level:** 0 — Reference (fully implemented)

**Learning objectives:**
- FastAPI `OAuth2PasswordBearer`, `Depends()` for security
- `passlib[bcrypt]` for password hashing (no `password_hash()` shortcut)
- JWT creation/decoding with `python-jose`
- `pydantic-settings` for environment configuration
- React `useContext` pattern for global auth state
- Custom hook (`useAuth`) that wraps context
- `React.createContext` + `useReducer` for auth state machine
- React Router `<Navigate>` for route guarding

#### Backend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-01-B-01 | `POST /auth/register` accepts `{email, password, name}` | Returns 201 with user object; password is hashed in DB |
| REQ-01-B-02 | `POST /auth/register` rejects duplicate email | Returns 409 with error message |
| REQ-01-B-03 | `POST /auth/token` accepts `{username (email), password}` as form data | Returns `{access_token, token_type: "bearer"}` on valid credentials |
| REQ-01-B-04 | `POST /auth/token` rejects wrong password | Returns 401 |
| REQ-01-B-05 | JWT token expires after 30 minutes | Expired token returns 401 on any protected route |
| REQ-01-B-06 | `GET /auth/me` returns current user from token | Returns user object; requires valid JWT |
| REQ-01-B-07 | Passwords are hashed with bcrypt (not stored plaintext) | `passlib.verify()` returns True; raw string not in DB |

#### Frontend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-01-F-01 | `AuthContext` provides `{user, token, login, logout, isLoading}` | Context value accessible via `useAuth()` hook in any child |
| REQ-01-F-02 | `useAuth().login(email, password)` calls `POST /auth/token` and stores JWT in memory | Token stored in context state (not localStorage for XSS mitigation) |
| REQ-01-F-03 | `<AuthGuard>` redirects unauthenticated users to `/login` | Navigation to `/projects` without token redirects to `/login` |
| REQ-01-F-04 | `<LoginForm>` shows field-level validation errors | Submitting empty form shows "Email is required" and "Password is required" |
| REQ-01-F-05 | `<LoginForm>` shows API error on invalid credentials | Server 401 response shows "Invalid email or password" inline |
| REQ-01-F-06 | `<RegisterForm>` validates password minimum length (8 chars) | Zod schema enforces; error shown before API call |
| REQ-01-F-07 | Logout clears token from context and redirects to `/login` | After `useAuth().logout()`, `user` is null and route is `/login` |

---

### REQ-02: Projects CRUD

**Level:** 1 — Guided (GET + list implemented; POST, PUT, DELETE are TODOs)

**Learning objectives:**
- TanStack Query `useQuery` and `useMutation` (server state)
- React Router `useNavigate`, `useParams`, nested routes, `<Outlet>`
- SQLAlchemy `AsyncSession` query patterns (`select`, `where`, `scalars`)
- Alembic migration authoring
- pytest fixtures with factory pattern
- Ownership enforcement in Depends()

#### Backend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-02-B-01 | `GET /projects` returns list of authenticated user's projects | Returns `[]` for new user; returns array after creation |
| REQ-02-B-02 | `POST /projects` creates a project owned by current user | Returns 201 with `{id, name, description, created_at, owner_id}` |
| REQ-02-B-03 | `GET /projects/{id}` returns a single project | Returns 404 if not found or not owned by user |
| REQ-02-B-04 | `PUT /projects/{id}` updates name/description | Returns updated project; 404 if wrong owner |
| REQ-02-B-05 | `DELETE /projects/{id}` deletes project and cascades to tasks | Returns 204; subsequent GET returns 404 |
| REQ-02-B-06 | All project routes require authentication | Returns 401 when no/invalid JWT provided |
| REQ-02-B-07 | Project name max 100 chars; description max 500 chars | Pydantic validation returns 422 on violation |

#### Frontend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-02-F-01 | `useProjects()` hook returns `{projects, isLoading, error}` via TanStack Query | Loading state shown during fetch; list rendered on success |
| REQ-02-F-02 | `useCreateProject()` mutation invalidates project list on success | After successful POST, `useProjects` refetches automatically |
| REQ-02-F-03 | `<ProjectList>` renders empty state when no projects exist | Shows "No projects yet. Create one!" message |
| REQ-02-F-04 | `<ProjectList>` renders a card per project with name and task count | Each card shows name, description excerpt, and link to `/projects/:id` |
| REQ-02-F-05 | `<ProjectForm>` is controlled — all fields use `value` + `onChange` | Form works with `React Hook Form`; no uncontrolled inputs |
| REQ-02-F-06 | Navigating to `/projects/:id` that doesn't exist shows 404 page | `useProject(id)` error state renders `<NotFound>` component |
| REQ-02-F-07 | Delete project shows confirmation before calling API | Clicking delete opens modal; API called only on confirm |

---

### REQ-03: Tasks CRUD

**Level:** 2 — Exercise (tests written; implementations are empty stubs)

**Learning objectives:**
- `useEffect` with dependency array (fetch on project change)
- Controlled form inputs — no `v-model`, explicit `value` + `onChange`
- `React Hook Form` + `Zod` schema validation
- Lifting state up / callback props replacing `$emit`
- TypeScript discriminated unions for task status
- FastAPI async route handlers with async SQLAlchemy
- Pydantic nested models and validators
- `@pytest.mark.parametrize` for validation edge cases

#### Backend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-03-B-01 | `GET /projects/{project_id}/tasks` returns tasks for a project | Returns array; 404 if project doesn't belong to user |
| REQ-03-B-02 | `POST /projects/{project_id}/tasks` creates a task | Returns 201 with `{id, title, description, status, due_date, project_id}` |
| REQ-03-B-03 | Task `status` enum: `todo`, `in_progress`, `done` | Returns 422 for invalid status value |
| REQ-03-B-04 | `PUT /projects/{project_id}/tasks/{task_id}` updates task fields | Partial update — only provided fields are changed |
| REQ-03-B-05 | `DELETE /projects/{project_id}/tasks/{task_id}` deletes task | Returns 204 |
| REQ-03-B-06 | `due_date` must be an ISO 8601 date string or null | Pydantic validator raises 422 for invalid date format |
| REQ-03-B-07 | Task title max 200 chars; required | 422 on empty title or title > 200 chars |
| REQ-03-B-08 | Bulk status update: `PATCH /projects/{project_id}/tasks` with array of `{id, status}` | Returns list of updated tasks; partial success returns 207 |

#### Frontend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-03-F-01 | `useTasks(projectId)` re-fetches when `projectId` changes | Navigating between projects triggers new fetch; stale data not shown |
| REQ-03-F-02 | `<TaskForm>` submits only when all Zod validations pass | Title required; status must be valid enum value; inline errors on blur |
| REQ-03-F-03 | `<TaskForm>` `onSuccess` callback lifts result to parent | Parent component receives new task via prop callback (no direct state mutation in child) |
| REQ-03-F-04 | `<TaskList>` groups tasks by status column (Kanban-lite) | Three columns: "To Do", "In Progress", "Done" |
| REQ-03-F-05 | Status change via dropdown triggers optimistic UI update | Status change appears immediately; reverts on API error |
| REQ-03-F-06 | `<TaskList>` uses `React.memo` to prevent re-renders when parent re-renders with same tasks | Verified via RTL render count assertion |
| REQ-03-F-07 | Due date shown as relative time ("due in 2 days") | Uses `date-fns` `formatDistanceToNow` |

---

### REQ-04: Tags & Labels

**Level:** 3 — Spec (requirements documented; no code yet)

**Learning objectives:**
- `useMemo` for derived/filtered state (Vue's `computed()` equivalent)
- `useCallback` to stabilize callbacks passed to memoized children
- Zustand store for client-side tag color preferences
- SQLAlchemy many-to-many with association table
- `relationship()`, eager loading vs lazy loading

#### Backend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-04-B-01 | `GET /tags` returns all tags owned by current user | Returns array of `{id, name, color}` |
| REQ-04-B-02 | `POST /tags` creates a tag | Name max 50 chars; color must be valid hex (#rrggbb) |
| REQ-04-B-03 | `POST /tasks/{task_id}/tags/{tag_id}` attaches a tag to a task | Returns 204; 404 if task/tag not owned by user |
| REQ-04-B-04 | `DELETE /tasks/{task_id}/tags/{tag_id}` detaches a tag | Returns 204 |
| REQ-04-B-05 | `GET /projects/{project_id}/tasks` response includes `tags` array per task | Eager-loaded; not N+1 queries |

#### Frontend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-04-F-01 | Zustand `useTagStore` holds `{selectedTagIds: string[]}` for filter state | Selecting a tag filter updates store; persists during navigation within session |
| REQ-04-F-02 | `filteredTasks` derived in `<TaskList>` via `useMemo` | Recalculates only when `tasks` or `selectedTagIds` changes |
| REQ-04-F-03 | Tag filter callback `onTagToggle` wrapped in `useCallback` | `<TagFilter>` (memoized child) does not re-render when parent re-renders for unrelated reason |
| REQ-04-F-04 | Tag color shown as a colored dot badge on task cards | Color hex from API applied as inline `backgroundColor` style |

---

### REQ-05: Dashboard & Stats

**Level:** 3 — Spec (requirements documented; no code yet)

**Learning objectives:**
- `useEffect` with async data fetching and cleanup (stale request cancellation)
- `useEffect` dependency array — understanding what triggers re-runs
- `asyncio.gather()` for parallel async queries in Python
- `useReducer` for complex local state (filters, date range, loading/error)
- `React.memo` and render profiling

#### Backend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-05-B-01 | `GET /dashboard/stats` returns aggregate counts | Returns `{total_projects, total_tasks, tasks_by_status: {todo, in_progress, done}, overdue_tasks}` |
| REQ-05-B-02 | Stats query runs project + task counts in parallel | Implementation must use `asyncio.gather()` for the two independent queries |
| REQ-05-B-03 | `GET /dashboard/activity` returns last 10 task updates | Returns array of `{task_id, title, status, updated_at, project_name}` ordered by `updated_at DESC` |
| REQ-05-B-04 | Stats endpoint responds in < 200ms for up to 1000 tasks | Verified with a seeded DB pytest benchmark |

#### Frontend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-05-F-01 | `<Dashboard>` fetches stats on mount via `useEffect` | Effect runs once on mount; no infinite loop; loading spinner shown |
| REQ-05-F-02 | `useEffect` cleanup cancels in-flight requests on unmount | AbortController used; "Can't perform state update on unmounted component" warning never appears |
| REQ-05-F-03 | Date range filter uses `useReducer` | Filter state: `{startDate, endDate, isLoading, error}` managed via dispatch actions |
| REQ-05-F-04 | Stats cards are wrapped in `React.memo` | Changing date filter does not re-render stat cards that haven't changed |
| REQ-05-F-05 | `useCallback` stabilizes the dispatch function passed to `<DateRangeFilter>` | `<DateRangeFilter>` is memoized; does not re-render on parent re-render |

---

### REQ-06: User Profile

**Level:** 3 — Spec (requirements documented; no code yet)

**Learning objectives:**
- TanStack Query optimistic updates (`onMutate`, `onError`, `onSettled`)
- `useRef` for uncontrolled DOM access (focus management)
- FastAPI `BackgroundTasks` for non-critical async work
- `pydantic-settings` with `.env` file
- `useLayoutEffect` for post-DOM-mutation side effects

#### Backend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-06-B-01 | `GET /users/me` returns current user profile | Returns `{id, email, name, created_at}` |
| REQ-06-B-02 | `PATCH /users/me` updates name and/or email | Partial update; 409 on duplicate email |
| REQ-06-B-03 | `POST /users/me/change-password` changes password | Requires `{current_password, new_password}`; 401 if current is wrong |
| REQ-06-B-04 | On name change, send a "profile updated" notification (simulated) | Uses `BackgroundTasks` to print/log the notification asynchronously |

#### Frontend requirements

| ID | Requirement | Acceptance Criterion |
|---|---|---|
| REQ-06-F-01 | Profile name update uses optimistic UI via TanStack Query | Name change appears instantly; reverts with error toast on API failure |
| REQ-06-F-02 | After successful name update, input field is focused via `useRef` | `inputRef.current.focus()` called in mutation `onSuccess` |
| REQ-06-F-03 | Password change form resets after success | `useLayoutEffect` used to reset focus to first field after animation |

---

## 8. Data Model

```
users
  id          UUID PRIMARY KEY
  email       VARCHAR(255) UNIQUE NOT NULL
  name        VARCHAR(100) NOT NULL
  hashed_password VARCHAR NOT NULL
  created_at  TIMESTAMP DEFAULT NOW()

projects
  id          UUID PRIMARY KEY
  name        VARCHAR(100) NOT NULL
  description VARCHAR(500)
  owner_id    UUID FK → users.id ON DELETE CASCADE
  created_at  TIMESTAMP DEFAULT NOW()
  updated_at  TIMESTAMP DEFAULT NOW()

tasks
  id          UUID PRIMARY KEY
  title       VARCHAR(200) NOT NULL
  description TEXT
  status      ENUM('todo','in_progress','done') DEFAULT 'todo'
  due_date    DATE NULLABLE
  project_id  UUID FK → projects.id ON DELETE CASCADE
  created_at  TIMESTAMP DEFAULT NOW()
  updated_at  TIMESTAMP DEFAULT NOW()

tags
  id          UUID PRIMARY KEY
  name        VARCHAR(50) NOT NULL
  color       VARCHAR(7) NOT NULL  -- hex color #rrggbb
  owner_id    UUID FK → users.id ON DELETE CASCADE

task_tags  (association table)
  task_id     UUID FK → tasks.id ON DELETE CASCADE
  tag_id      UUID FK → tags.id ON DELETE CASCADE
  PRIMARY KEY (task_id, tag_id)
```

---

## 9. API Contract

### Base URL: `http://localhost:8000/api/v1`

| Method | Path | Auth | Level | Description |
|---|---|---|---|---|
| POST | `/auth/register` | No | 0 | Register new user |
| POST | `/auth/token` | No | 0 | Login, returns JWT |
| GET | `/auth/me` | Yes | 0 | Get current user from token |
| GET | `/projects` | Yes | 1 | List user's projects |
| POST | `/projects` | Yes | 1 | Create project (TODO) |
| GET | `/projects/{id}` | Yes | 1 | Get project (TODO) |
| PUT | `/projects/{id}` | Yes | 1 | Update project (TODO) |
| DELETE | `/projects/{id}` | Yes | 1 | Delete project (TODO) |
| GET | `/projects/{id}/tasks` | Yes | 2 | List tasks (EXERCISE) |
| POST | `/projects/{id}/tasks` | Yes | 2 | Create task (EXERCISE) |
| PUT | `/projects/{id}/tasks/{tid}` | Yes | 2 | Update task (EXERCISE) |
| DELETE | `/projects/{id}/tasks/{tid}` | Yes | 2 | Delete task (EXERCISE) |
| PATCH | `/projects/{id}/tasks` | Yes | 2 | Bulk status update (EXERCISE) |
| GET | `/tags` | Yes | 3 | List tags (SPEC) |
| POST | `/tags` | Yes | 3 | Create tag (SPEC) |
| POST | `/tasks/{id}/tags/{tid}` | Yes | 3 | Attach tag (SPEC) |
| DELETE | `/tasks/{id}/tags/{tid}` | Yes | 3 | Detach tag (SPEC) |
| GET | `/dashboard/stats` | Yes | 3 | Dashboard stats (SPEC) |
| GET | `/dashboard/activity` | Yes | 3 | Recent activity (SPEC) |
| GET | `/users/me` | Yes | 3 | User profile (SPEC) |
| PATCH | `/users/me` | Yes | 3 | Update profile (SPEC) |
| POST | `/users/me/change-password` | Yes | 3 | Change password (SPEC) |

---

## 10. File Structure

```
ramp-app/
├── PRD.md                          ← This document
├── README.md                       ← Setup instructions
├── .gitignore
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 ← FastAPI app factory [LEVEL 0]
│   │   ├── config.py               ← pydantic-settings config [LEVEL 0]
│   │   ├── database.py             ← AsyncSession setup [LEVEL 0]
│   │   ├── dependencies.py         ← Depends() functions [LEVEL 0]
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py             ← User model [LEVEL 0]
│   │   │   ├── project.py          ← Project model [LEVEL 0]
│   │   │   ├── task.py             ← Task model [LEVEL 1]
│   │   │   └── tag.py              ← Tag + association [LEVEL 3 SPEC]
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py             ← Token + user schemas [LEVEL 0]
│   │   │   ├── project.py          ← Project schemas [LEVEL 1]
│   │   │   ├── task.py             ← Task schemas [LEVEL 2]
│   │   │   └── tag.py              ← Tag schemas [LEVEL 3 SPEC]
│   │   └── routers/
│   │       ├── __init__.py
│   │       ├── auth.py             ← Auth routes [LEVEL 0]
│   │       ├── projects.py         ← Projects routes [LEVEL 1]
│   │       ├── tasks.py            ← Task routes [LEVEL 2 EXERCISE]
│   │       └── tags.py             ← Tag routes [LEVEL 3 SPEC]
│   ├── tests/
│   │   ├── conftest.py             ← Shared fixtures [LEVEL 0]
│   │   ├── test_auth.py            ← Auth tests [LEVEL 0]
│   │   ├── test_projects.py        ← Project tests [LEVEL 1]
│   │   ├── test_tasks.py           ← Task tests [LEVEL 2 - MUST PASS]
│   │   └── test_tags.py            ← Tag tests [LEVEL 3 SPEC - empty]
│   ├── alembic/
│   │   ├── env.py
│   │   └── versions/
│   │       └── 0001_initial_schema.py
│   ├── alembic.ini
│   ├── requirements.txt
│   ├── pyproject.toml
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── main.tsx                ← App entry [LEVEL 0]
    │   ├── App.tsx                 ← Router setup [LEVEL 0]
    │   ├── router.tsx              ← Route definitions [LEVEL 0]
    │   ├── api/
    │   │   ├── client.ts           ← Axios instance with interceptors [LEVEL 0]
    │   │   ├── auth.ts             ← Auth API calls [LEVEL 0]
    │   │   ├── projects.ts         ← Project API calls [LEVEL 1]
    │   │   └── tasks.ts            ← Task API calls [LEVEL 2 EXERCISE]
    │   ├── context/
    │   │   └── AuthContext.tsx     ← Auth context + useAuth hook [LEVEL 0]
    │   ├── hooks/
    │   │   ├── useProjects.ts      ← TanStack Query hooks [LEVEL 1]
    │   │   └── useTasks.ts         ← Task query hooks [LEVEL 2 EXERCISE]
    │   ├── store/
    │   │   └── useTagStore.ts      ← Zustand tag filter store [LEVEL 3 SPEC]
    │   ├── features/
    │   │   ├── auth/
    │   │   │   ├── LoginForm.tsx           [LEVEL 0]
    │   │   │   ├── LoginForm.test.tsx      [LEVEL 0]
    │   │   │   ├── RegisterForm.tsx        [LEVEL 0]
    │   │   │   └── RegisterForm.test.tsx   [LEVEL 0]
    │   │   ├── projects/
    │   │   │   ├── ProjectList.tsx         [LEVEL 1]
    │   │   │   ├── ProjectList.test.tsx    [LEVEL 1]
    │   │   │   ├── ProjectForm.tsx         [LEVEL 1]
    │   │   │   └── ProjectForm.test.tsx    [LEVEL 1]
    │   │   ├── tasks/
    │   │   │   ├── TaskList.tsx            [LEVEL 2 EXERCISE]
    │   │   │   ├── TaskList.test.tsx       [LEVEL 2 - MUST PASS]
    │   │   │   ├── TaskForm.tsx            [LEVEL 2 EXERCISE]
    │   │   │   └── TaskForm.test.tsx       [LEVEL 2 - MUST PASS]
    │   │   ├── tags/
    │   │   │   └── TagFilter.tsx           [LEVEL 3 SPEC]
    │   │   └── dashboard/
    │   │       ├── Dashboard.tsx           [LEVEL 3 SPEC]
    │   │       └── Dashboard.test.tsx      [LEVEL 3 SPEC]
    │   ├── components/
    │   │   ├── AuthGuard.tsx       [LEVEL 0]
    │   │   ├── Layout.tsx          [LEVEL 0]
    │   │   ├── NotFound.tsx        [LEVEL 0]
    │   │   └── ErrorBoundary.tsx   [LEVEL 0]
    │   ├── test-utils.tsx          ← Custom render wrapper [LEVEL 0]
    │   └── types/
    │       └── index.ts            ← Shared TypeScript types [LEVEL 0]
    ├── index.html
    ├── vite.config.ts
    ├── tsconfig.json
    ├── package.json
    └── .env.example
```

---

## 11. Priority Exercises (Low-Score Areas)

These exercises specifically address the patterns identified as hardest for Vue3/PHP → React/Python transitions. Complete these in order.

### Exercise 1 — `useEffect` Dependency Array (REQ-05-F-01, REQ-05-F-02)
**File:** `frontend/src/features/dashboard/Dashboard.tsx`
**The trap:** A Vue3 developer will instinctively write an empty `[]` dep array or omit it entirely.
**Task:** Implement the stats fetch with proper AbortController cleanup. Tests verify no "unmounted component" warnings.
**Key concept:** `useEffect` cleanup function — what it is, when it runs, why omitting it causes memory leaks.

### Exercise 2 — `useCallback` + `useMemo` (REQ-04-F-02, REQ-04-F-03)
**File:** `frontend/src/features/tasks/TaskList.tsx` + `frontend/src/features/tags/TagFilter.tsx`
**The trap:** Vue handles memoization automatically via the reactivity system. React does not.
**Task:** Derive `filteredTasks` via `useMemo`; stabilize the toggle callback with `useCallback`.
**Key concept:** Referential equality in JavaScript — why a new function reference causes re-renders.

### Exercise 3 — Controlled Forms (REQ-03-F-02)
**File:** `frontend/src/features/tasks/TaskForm.tsx`
**The trap:** Vue's `v-model` is a two-way binding shortcut. React has no equivalent.
**Task:** Build a fully controlled form with React Hook Form and Zod. Every field must have `value` + `onChange`.
**Key concept:** React's one-way data flow — the form's state lives in React, not the DOM.

### Exercise 4 — FastAPI async + SQLAlchemy session lifecycle (REQ-03-B-01..08)
**File:** `backend/app/routers/tasks.py`
**The trap:** PHP developers write synchronous code; SQLAlchemy sessions behave differently from Eloquent.
**Task:** Implement all task CRUD routes using `async def` and `AsyncSession`. Avoid `DetachedInstanceError`.
**Key concept:** `async with` session scope; never access lazy-loaded attributes after the session closes.

### Exercise 5 — pytest fixtures + conftest.py (REQ-02-B-01..07)
**File:** `backend/tests/test_projects.py`
**The trap:** PHPUnit `setUp()` is a single method. pytest fixtures are dependency-injected and composable.
**Task:** Complete the missing project route implementations until all `test_projects.py` tests pass.
**Key concept:** Fixture scopes (`function` vs `session`); factory fixtures returning callables; `conftest.py` sharing across files.

### Exercise 6 — Pydantic v2 validators (REQ-03-B-06, REQ-03-B-07)
**File:** `backend/app/schemas/task.py`
**The trap:** PHP Form Requests use method-based validation rules. Pydantic uses declarative annotations.
**Task:** Implement the `TaskCreate` and `TaskUpdate` schemas with custom `@field_validator` for `due_date` and `status`.
**Key concept:** Pydantic `@field_validator`, `model_validator`, `ValidationError` structure.

---

## 12. Scope Exclusions

The following are explicitly out of scope for this skeleton:

- **WebSockets / real-time collaboration** — adds async complexity beyond the ramp-up goal
- **File attachments** — not relevant to assessed topics
- **Email sending** — not assessed; simulated with BackgroundTasks log only
- **Role-based permissions** — only owner-level access; no admin/viewer roles
- **Pagination** — endpoints return full lists; pagination adds boilerplate that obscures patterns
- **Docker / deployment** — local development only; Docker config is a post-ramp-up task
- **i18n** — English only
- **Dark mode** — no theme switching
- **Testing: E2E (Playwright/Cypress)** — unit and integration tests only

---

## 13. Setup Checklist

### Backend

```bash
# Prerequisites: Python 3.12+, pip

cd backend

# 1. Create virtual environment (IMPORTANT: never install globally)
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Copy env file and set values
cp .env.example .env

# 4. Run migrations
alembic upgrade head

# 5. Run tests (all Level 0 tests must pass; Level 2 tests will fail until exercised)
pytest -v

# 6. Start dev server
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
# Prerequisites: Node.js 20+

cd frontend

# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env.local

# 3. Run tests (Level 0 & 1 pass; Level 2 tests fail until exercised)
npm run test

# 4. Start dev server
npm run dev
```

### Expected initial test run

```
backend/  → pytest -v
  PASSED  tests/test_auth.py::test_register_user_returns_201
  PASSED  tests/test_auth.py::test_register_duplicate_email_returns_409
  PASSED  tests/test_auth.py::test_login_returns_access_token
  PASSED  tests/test_auth.py::test_login_wrong_password_returns_401
  PASSED  tests/test_auth.py::test_get_me_returns_current_user
  PASSED  tests/test_projects.py::test_list_projects_returns_empty_array
  FAILED  tests/test_projects.py::test_create_project_returns_201     ← Exercise
  FAILED  tests/test_tasks.py::test_create_task_returns_201           ← Exercise
  ...

frontend/ → npm run test
  ✓  LoginForm.test.tsx > should render email and password fields
  ✓  LoginForm.test.tsx > should show error on invalid credentials
  ✓  RegisterForm.test.tsx > should validate password minimum length
  ✓  ProjectList.test.tsx > should render empty state when no projects
  ✗  TaskForm.test.tsx > should submit form with valid data           ← Exercise
  ✗  TaskList.test.tsx > should group tasks by status column          ← Exercise
  ...
```
