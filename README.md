# Personal Finance Tracker

A responsive MERN personal-finance application for recording income and expenses, reviewing monthly cash flow, and understanding spending by category.

## Stack and architecture

- **Frontend:** React 19 + Vite 8 + Tailwind CSS 4
- **Server state:** TanStack React Query 5 (queries, mutations, caching, refetching, and cache invalidation)
- **Backend:** Node.js 22+ + Express 5
- **Database:** MongoDB Atlas + Mongoose 9
- **Authentication:** JWT and bcryptjs password hashing
- **Validation:** Zod
- **Profile images:** Cloudinary (optional)
- **Charts:** Lightweight responsive SVG charts (no additional chart runtime)

The repository is a monorepo. `frontend/` and `backend/` are separate applications in one Git repository. During development, the root `npm run dev` command uses Concurrently to start the API and Vite together; Vite proxies API requests to Express. For local Node hosting, Express serves the Vite build and API from the same origin. On Vercel, the Express Function handles API and React Router fallback requests, while root `public/` assets are served by Vercel's CDN. Tailwind CSS v4 is connected through its first-party Vite plugin and the interface is built from shadcn/ui components whose colours come from theme tokens (light and dark mode). TanStack Query manages remote server state, including cache keys scoped by the signed-in user and automatic invalidation after successful mutations.

## Features

- Register and sign in with HttpOnly cookie-based JWT authentication.
- Protected personal workspace and account-scoped transaction access.
- Monthly dashboard with net cash flow, income, expenses, savings rate, six-month trend, category mix, and recent activity.
- Transaction creation, editing, deletion, search, category/type/date filters, pagination, and CSV export for the current page.
- Monthly reports with six-month cash-flow trends and category analysis.
- Profile page, Cloudinary profile-photo upload, and display-currency preference.
- Administrator overview for accounts with the `admin` role.
- Swagger UI and OpenAPI JSON for the REST API.
- Responsive layouts for desktop, tablet, and mobile.

## Requirements

- Node.js `22.12` or newer (Node.js 24 or 26 is suitable; the project currently allows versions below 27).
- npm
- A MongoDB Atlas cluster and database user
- Cloudinary credentials only if profile-picture uploads are required

## 1. Configure the environment

From the repository root, create `.env`:

```powershell
Copy-Item .env.example .env
```

Fill in the values:

```dotenv
NODE_ENV=development
PORT=5000
MONGO_URI_DEV=mongodb+srv://<user>:<password>@<cluster-host>/personal_finance_tracker_dev?retryWrites=true&w=majority
MONGO_URI_PRO=mongodb+srv://<user>:<password>@<cluster-host>/personal_finance_tracker?retryWrites=true&w=majority
MONGO_SERVER_SELECTION_TIMEOUT_MS=15000
JWT_SECRET=<random-secret-at-least-32-characters>
JWT_EXPIRES_IN=1d
# Optional local-only override; never set false on a public HTTPS deployment.
AUTH_COOKIE_SECURE=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Use separate databases for development and production. URL-encode special characters in the MongoDB username/password section of the connection URI. In MongoDB Atlas, add your current public IP address under **Security → Network Access** and ensure the database user has access to the intended database. Do not use `0.0.0.0/0` as a permanent workaround.

Keep `.env` private. It is ignored by Git. Never paste MongoDB URIs, JWT secrets, Cloudinary API secrets, or access tokens into GitHub or support messages.

## 2. Install dependencies

Run once from the root folder:

```powershell
npm run install:all
```

This uses `npm install` for the root and Frontend so npm can resolve the added dependencies and refresh both lockfiles. Root development scripts use Concurrently 10.0.7 to run the API and Vite together. The Frontend dependencies include `@tanstack/react-query` 5.108.4, `tailwindcss` 4.3.5, and `@tailwindcss/vite` 4.3.5. Run this command after updating dependencies; After dependency changes are complete and both lockfiles are committed, use `npm ci` for a clean, reproducible install.

## 3. Run both applications

```powershell
npm run dev
```

The root command uses `concurrently --kill-others-on-fail` with the `dev:api` and `dev:web` scripts. Press `Ctrl+C` once to stop both processes.

This starts the Express API and Vite Frontend together.

| Service | Local address |
|---|---|
| React application | http://127.0.0.1:5173 |
| Express API | http://localhost:5000 |
| Health check | http://localhost:5000/health |
| Swagger UI | http://localhost:5000/docs |
| OpenAPI JSON | http://localhost:5000/docs.json |

Open the **React application** at `http://127.0.0.1:5173`. Vite proxies `/api`, `/health`, and `/docs` to Express. You can also run either side separately:

```powershell
npm run dev:api
npm run dev:web
```

## Frontend architecture

The full guide (Somali) is in `docs/FRONTEND-ARCHITECTURE-SO.md`. The step-by-step hosting checklist is in `docs/DEPLOYMENT-CHECKLIST-SO.md`. In short:

- `src/api/` – every backend call (`import { api } from "@/api"` → `api.auth.login()`, `api.transactions.list()` …).
- `src/auth/` – `AuthProvider`, cookie-session handling, cross-tab sync, route guards (`ProtectedRoute`, `PublicOnlyRoute`, `RequireRole`), inactivity timeout.
- `src/app/router.jsx` – one route table: `/sign-in`, `/sign-up`, `/logout`, `/dashboard`, `/transactions`, `/reports`, `/profile`, `/admin`; every page is lazy-loaded.
- `src/features/<area>/` – pages and components grouped by feature; `src/components/ui/` – shadcn/ui; `src/hooks/` – TanStack Query hooks.
- Colours live only in `src/Styles/index.css` as shadcn tokens (`--primary`, `--background`, …), so light/dark themes and re-theming are one-file changes.
- In development a **TanStack Query Devtools** button (palm-tree icon, bottom-left) lists every request, cache entry and mutation. It is not included in production builds.

## Security overview

- Passwords: bcrypt (cost 12); new passwords need 8+ characters with a letter and a number; sign-in is timing-safe against account enumeration.
- Sessions: HS256 JWT, issuer/audience checked, `HttpOnly` + `SameSite=Strict` cookie, `Secure` in production, and `JWT_EXPIRES_IN` default `1d`. The browser JavaScript never reads or stores the JWT.
- CSRF protection: state-changing authenticated requests require a signed double-submit `pft_csrf` cookie and matching `X-CSRF-Token` header.
- “Keep me signed in” OFF uses a browser-session cookie; ON adds a cookie expiry matching the JWT expiry.
- Per-user `tokenVersion` lets **Sign out of all devices** (`POST /api/auth/logout-all`) revoke all existing sessions. Expired/revoked sessions end automatically; cross-tab sync stores only a non-sensitive timestamp; idle sign-out remains enabled (`VITE_IDLE_TIMEOUT_MINUTES`).
- Authorization: `ProtectedRoute` and `RequireRole` in the client, `protect` and `authorize('admin')` on the API (the API is always the real authority).
- Uploads: 4 MB cap, MIME allowlist and server-side file-signature verification before Cloudinary upload.
- Errors: production 5xx responses return a generic message; detailed errors remain in server logs.
- Headers: strict Content-Security-Policy (scripts from this origin only; relaxed only on `/docs`), `Cache-Control: no-store` on `/api`, Permissions-Policy, clickjacking protection. Fonts are self-hosted.
- Rate limits: 100 requests / 15 min / IP on the API, 10 failed sign-ins / 15 min / IP, 10 registrations / 15 min / IP.
- `/docs` is disabled in production unless `ENABLE_API_DOCS=true`.

## API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | Server and database health |
| GET | `/docs` | Public (dev, or `ENABLE_API_DOCS=true`) | Swagger UI |
| GET | `/docs.json` | Public (dev, or `ENABLE_API_DOCS=true`) | OpenAPI specification |
| POST | `/api/auth/register` | Public | Register account |
| POST | `/api/auth/login` | Public | Sign in and receive HttpOnly session cookie |
| POST | `/api/auth/logout` | Session + CSRF | Clear the current browser session |
| GET | `/api/auth/profile` | User | Current user's profile |
| POST | `/api/auth/logout-all` | User + CSRF | Revoke every session of the account (all devices) |
| GET | `/api/categories` | Public | Available income/expense categories |
| POST | `/api/transactions` | User + CSRF | Create transaction |
| GET | `/api/transactions` | User | Search, filter, and paginate own transactions |
| GET | `/api/transactions/monthly-summary` | User | Monthly totals by category |
| PUT | `/api/transactions/:id` | Owner + CSRF | Update an owned transaction |
| DELETE | `/api/transactions/:id` | Owner + CSRF | Delete an owned transaction |
| POST | `/api/upload/profile-picture` | User + CSRF | Upload profile photo to Cloudinary |
| GET | `/api/admin/overview` | Admin | Exercise/demo platform-wide totals and top expense categories |

Protected browser requests use the `pft_session` HttpOnly cookie automatically. For state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`), the client also sends the readable `pft_csrf` cookie value in the `X-CSRF-Token` header. Never copy the session JWT into browser storage.

Income amounts must be positive. Expense amounts must be negative in API requests and in MongoDB. Amounts are limited to 1,000,000,000 and two decimal places; summary responses are rounded to cents to avoid displaying normal floating-point aggregation noise. This exercise stores amounts as JavaScript/MongoDB Number values, not exact financial Decimal128 values, and is not intended for real financial records. The Frontend asks for a positive amount and applies the sign based on the selected transaction type. Summary responses return expense totals as positive values. Net cash flow is income minus expenses.

## 4. Build and run production locally

Before testing the production server locally over plain HTTP, set `AUTH_COOKIE_SECURE=false` only in your local `.env`; remove it again before a public deployment. On Render/HTTPS leave it unset so session cookies are Secure.

Run the focused tests with `npm test` and frontend lint with `npm run lint`.

Build React:

```powershell
npm run build
```

Start Express in production mode:

```powershell
$env:NODE_ENV="production"
npm start
```

Express serves the files in root `public/` and the `/api` endpoints from the same origin. Frontend pages use React Router browser URLs (for example, `/dashboard` and `/reports`). Express includes an SPA fallback that returns `public/index.html` for frontend routes, so direct URL refresh works when the built frontend is served by this backend.

## Exercise scope and known limitations

This repository is a learning exercise, not a production financial service. Transaction amounts remain JavaScript/MongoDB Number values; the app enforces two decimal places and rounds summaries for display, but it does not claim banking-grade decimal accounting. The currency preference changes formatting only and does not convert stored values. The Admin overview intentionally aggregates sample platform-wide exercise data. Do not enter real financial or highly sensitive personal information.

Email verification, password reset, production backups/restore drills, centralized multi-instance rate limiting, and full automated end-to-end browser tests are outside the current exercise scope and remain future learning tasks. The included `npm test` suite covers focused backend utility/security checks only.

## Vercel full-stack deployment

The Somali deployment guide is in `docs/VERCEL-DEPLOYMENT-SO.md`. It covers the Express entry point, Vite build output, Vercel settings, environment variables, MongoDB Atlas network access and post-deploy checks. Use the repository root as the Vercel Root Directory and `main` as the Production Branch.

## Single-service deployment (for example, Render)

Connect the GitHub repository as one **Node.js Web Service**.

- **Root directory:** repository root
- **Build command:** `npm ci --include=dev && npm ci --prefix frontend --include=dev && npm run build` (use the committed root and frontend lockfiles for reproducible installs)
- **Start command:** `npm start`
- **Environment variables:** `NODE_ENV=production`, `MONGO_URI_PRO`, `JWT_SECRET`, and `JWT_EXPIRES_IN`; add the three Cloudinary variables if profile-photo uploads are enabled.

Allow the hosting provider's outbound network access in MongoDB Atlas. Prefer fixed outbound IPs or private networking where available. Let the host provide `PORT`; the Express server listens on `0.0.0.0`.

## Promote your own account to administrator

Register and sign in with the account you control, then from the repository root run:

```powershell
npm run set-admin -- you@example.com
```

The script uses `MONGO_URI_DEV` in development and `MONGO_URI_PRO` in production. Sign out and sign in again so the new session reflects the updated account role. Do not expose role promotion as a public API endpoint.

## React Router and shadcn/ui learning guide

The frontend now uses React Router for page URLs and shadcn/ui components for reusable interface elements. The full Somali tutorial, practical exercises, template/block workflow, and troubleshooting steps are in:

`docs/REACT-ROUTER-SHADCN-UI-WAXBARASHO-SO.md`

To add more shadcn components, open a terminal in `frontend` and use the shadcn CLI. Review any file overwrite prompt carefully. Template blocks can contain demo data; keep the project's React Query/API data as the source of truth.

## Project structure

```text
personal_finance_tracker/
├── backend/            (config, controllers, middleware, models, routes, schemas, utils …)
├── docs/
│   ├── DEPLOYMENT-CHECKLIST-SO.md
│   ├── FRONTEND-ARCHITECTURE-SO.md
│   └── REACT-ROUTER-SHADCN-UI-WAXBARASHO-SO.md
├── frontend/
│   ├── public/         (favicon, theme-init.js)
│   └── src/
│       ├── api/          backend calls (auth, transactions, categories, admin, upload)
│       ├── app/          App, providers, router
│       ├── auth/         AuthProvider, HttpOnly session state, guards, idle timeout
│       ├── components/
│       │   ├── ui/       shadcn/ui components
│       │   ├── common/   shared building blocks (PageHeader, StatCard …)
│       │   └── charts/   Recharts-based charts
│       ├── config/       paths, navigation, env, currencies
│       ├── features/     auth, dashboard, transactions, reports, profile, admin, errors
│       ├── hooks/        TanStack Query hooks
│       ├── layouts/      AuthLayout, AppLayout, Sidebar, Topbar
│       ├── lib/          format, queryClient, queryKeys, utils
│       ├── providers/    theme + preferences
│       └── Styles/       index.css (design tokens)
├── .env.example
└── package.json
```
