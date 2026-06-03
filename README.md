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

## Testing

```bash
cd backend && npm test
cd frontend && npm test
```

Backend tests use Vitest + Supertest against the Express app (no running server required). Frontend tests use Vitest + Testing Library with jsdom.


## Performance decisions and tradeoffs

| Decision | Benefit | Tradeoff |
|----------|---------|----------|
| In-memory store | Fast reads, zero database infra, simple local dev | Data resets on restart; not safe for multiple server instances |
| Full action-center payload per request | One round-trip, simple client state | Over-fetches if task lists grow; would need pagination or field selection later |
| Server-side urgency scoring on every GET | Centralized business rules, always consistent | Recomputed each request; negligible at demo scale, would cache or precompute at scale |
| Client refetch on student switch | Always shows fresh data after switching students | Extra network vs stale-while-revalidate (SWR/React Query) |
| JSON request logging to stdout | Low overhead, works with any log aggregator (12-factor) | No built-in rotation; platform handles collection |
| Request IDs on every response | Easier debugging and support correlation | Small header/body overhead per response |
| No database / ORM | Minimal latency and operational complexity | Not suitable as-is for durable production persistence |
| Dual UI libraries (shadcn + Ant Design) | Faster feature-rich UI for demo | Larger JS bundle than a single design system |

##CI run Logs

- Backend
    ✓ src/__tests__/actionCenter.integration.test.ts (5 tests) 575ms
        ✓ Action Center API > GET /health returns ok 75ms
        ✓ Action Center API > GET /students/stu_001/action-center returns action center payload 19ms
        ✓ Action Center API > GET /students/stu_001/action-center propagates client request id 16ms
        ✓ Action Center API > GET /students/unknown-id/action-center returns 404 with requestId 31ms
        ✓ Action Center API > PATCH /tasks/tsk_001/status with invalid status returns 400 with requestId  430ms

    Test Files  1 passed (1)
        Tests  5 passed (5)
    Start at  02:44:42
    Duration  14.98s (transform 325ms, setup 0ms, collect 12.89s, tests 575ms, environment 0ms, prepare 757ms)

- Frontend
     ✓ src/components/ErrorState.test.tsx (2 tests) 1053ms
        ✓ ErrorState > renders the error message in the description  516ms
        ✓ ErrorState > calls onRetry when the Retry button is clicked  520ms

    Test Files  1 passed (1)
            Tests  2 passed (2)
        Start at  03:06:20
        Duration  216.77s (transform 339ms, setup 7.51s, collect 104.45s, tests 1.05s, environment 91.24s, prepare 5.92s)