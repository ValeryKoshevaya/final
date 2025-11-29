# BookLens Copilot Instructions

## Project Overview
BookLens is a full-stack book lover's application with a TypeScript backend (Express + SQLite) and React frontend (Vite + Radix UI). The app features user authentication, book library management, quote sharing, and social discovery.

**Key Stack:**
- Backend: Express, TypeScript, SQLite, bcrypt/JWT auth
- Frontend: React 18, Vite, Radix UI components, Tailwind CSS
- Deployment: Docker Compose (backend on 3000, frontend on 5173 → 3000)

## Architecture & Data Flow

### Backend Structure (`backend/src/`)
- **`index.ts`**: Express app setup with CORS, mounts three routers: `/auth`, `/books`, `/quotes`
- **`db.ts`**: SQLite initialization with three tables: `users`, `books`, `quotes`. Auto-creates on startup
- **`auth.ts`**: Register/login endpoints with bcrypt password hashing. Returns JWT token (30-day expiry) from `ACCESS_SECRET`
- **`books.ts`** & **`quotes.ts`**: Resource endpoints with `authRequired` middleware for protected routes
- **`utils.ts`**: `authRequired` middleware extracts JWT from `Authorization: Bearer <token>` header and attaches `userId` to request

**Critical Pattern:** All auth-protected routes use the `authRequired` middleware. Tokens are sent as `Authorization: Bearer {token}`.

### Frontend Structure (`frontend/src/`)
- **`App.tsx`**: Tab-based navigation (library/discover/social/profile). Component names follow pattern `BookLoversXxxScreen`
- **`components/`**: Screen components map to router endpoints, plus `bottom-navigation.tsx` and `app-header.tsx`
- **`components/ui/`**: Radix UI primitives (accordion, dialog, form, etc.) + custom wrappers via shadcn pattern
- **`components/figma/`**: `ImageWithFallback.tsx` for handling image loading
- **Styling:** Tailwind CSS with shadcn/ui theme system (`globals.css` + component-level styles)

**Critical Pattern:** Screen components receive data hardcoded (e.g., `booklovers-library-screen.tsx`). No API integration visible yet—this is a design prototype ready for backend wiring.

## Development Workflows

### Running the Project
```bash
# Root: npm run dev (runs frontend + backend in parallel)
# OR individually:
npm run dev:frontend  # Vite on http://localhost:3000
npm run dev:backend   # ts-node-dev on http://localhost:3000 (API)
```

### Docker Deployment
```bash
docker compose up --build  # Starts both services with volumes for live reload
```
Backend volume maps `/app` for code hot-reload via ts-node-dev.

### Build Commands
- **Backend:** No explicit build; `npm start` runs pre-compiled `dist/index.js`
- **Frontend:** `npm run build` → outputs to `build/` directory (Vite target: esnext)

## Project-Specific Patterns & Conventions

### Authentication Flow
1. POST `/auth/register` or `/auth/login` with `{email, password, [name]}`
2. Response includes `user` object + `token` (JWT)
3. Frontend stores token and includes in subsequent requests: `Authorization: Bearer {token}`
4. Backend middleware `authRequired` validates token; on success, sets `req.userId`

**Bug Note (auth.ts line 27):** Login response returns `email: user.name` instead of `email: user.email` — likely copy-paste error.

### Database Patterns
- Tables use auto-increment INTEGER PRIMARY KEY `id`
- Timestamps stored as ISO strings (e.g., `createdAt TEXT`)
- Foreign keys are manual (e.g., `quotes.bookId` → `books.id`); no constraints enforced
- Queries use prepared statements with `?` placeholders (`db.get()`, `db.all()`, `db.run()`)

### Frontend Component Patterns
- **Screen Components:** Top-level pages named `BookLoversXxxScreen` or `XxxScreen`, use tab state from parent
- **UI Components:** Radix-based with Tailwind classes; shadcn structure (export function + cn utility for className merging)
- **Hardcoded Data:** Components like `booklovers-library-screen.tsx` have mock data arrays — replace with API calls when wiring backend
- **Icons:** lucide-react used throughout (Flame, BookOpen, Star, Quote, etc.)

### Styling Convention
- Tailwind utilities: `bg-gradient-to-br`, `from-primary/30`, spacing via `p-4 pb-20`, responsive via `max-w-md mx-auto`
- Gradients and theme colors tied to CSS variables (primary, accent, secondary, chart-1–4)
- Cards/buttons use shadcn patterns: `<Card>`, `<Button>`, `<Badge>` with consistent prop API

## Integration Points & Next Steps

### Frontend ↔ Backend Communication
- Vite dev server currently on port 3000; backend also on 3000 (conflicts in dev). Need API_URL env var or proxy
- Components should fetch from `/books`, `/quotes`, `/auth` endpoints — currently hardcoded with mock data
- Example: `BookLoversLibraryScreen` needs to call `GET /books` and render library data

### Key Missing Pieces
- Frontend API client/hook layer (fetch or axios wrapper)
- Environment variable setup for backend URL
- Form integration (react-hook-form available but not wired to auth forms)
- Persistent authentication state (localStorage/context)

### Files to Extend
- **`backend/src/auth.ts`**: Fix line 27 bug, add password validation/email format checks
- **`backend/src/books.ts`** & **`quotes.ts`**: Add filters, pagination, user-specific queries
- **`frontend/src/App.tsx`**: Add API integration layer, persist auth token
- **`frontend/src/components/booklovers-*.tsx`**: Replace hardcoded data with API calls via custom hooks

## Development Tips
- Use `ts-node-dev --respawn` for hot-reload in backend (volumes configured in Docker)
- Frontend Vite config has explicit aliases for every Radix UI module—required for build resolution
- Docker port mapping: frontend container's 5173 → host 3000 (see docker-compose.yml)
- Check `database.sqlite` in backend root for schema/data after running locally
