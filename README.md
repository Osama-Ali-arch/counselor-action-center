# Counselor Student Action Center

A full-stack mini feature that helps counselors quickly view a student’s profile, tasks, unread messages, urgency level, and update task status.

## Tech stack

| Layer | Stack |
|-------|--------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui, Ant Design |
| Backend | Node.js, Express 5, TypeScript |
| Data | In-memory mock data (seeded from `backend/src/mockdata/mockdata.ts`) |

## Prerequisites

- Node.js 18+

## Setup & run

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Server runs at **http://localhost:3001** (configurable via `PORT` in `backend/.env`).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at **http://localhost:5173** (Vite default). Set `VITE_API_URL` in `frontend/.env` if the API host differs.

### Production build

```bash
cd backend && npm run build
cd frontend && npm run build
```

## Demo

- Default student: **Maya Patel** (`stu_001`)
- Switch students in the UI: `stu_001`, `stu_002`, `stu_003`
- Toggle **light/dark** theme in the header


## Architecture

```
Test/
├── backend/src/
│   ├── mockdata/       # Static seed (IDs unchanged)
│   ├── store/          # In-memory mutable data
│   ├── repository/     # Store access + try/catch
│   ├── services/       # Business rules, urgency scoring
│   ├── controller/     # HTTP handlers + try/catch
│   ├── routes/         # Express routes + asyncHandler
│   ├── utils/          # errors, asyncHandler, urgency helpers
│   └── server.ts       # App bootstrap, global error middleware
└── frontend/src/
    ├── api/            # Fetch client + try/catch
    ├── hooks/          # useActionCenter, useUpdateTaskStatus
    ├── context/        # ThemeProvider (light/dark)
    ├── components/ui/  # shadcn primitives
    ├── components/     # Feature + antd widgets
    └── pages/          # ActionCenterPage
```

### UI libraries

- **shadcn/ui** — Card, Avatar, Badge, Switch, Skeleton, layout chrome
- **Ant Design** — Segmented switcher, Statistic, List, Select, Spin, Alert, Tag

```
