# Frontend-ka: Qaab-dhismeedka, Auth iyo Amniga

## 1. Folders-ka (meel walba waxay leedahay shaqo keliya)

| Folder | Waxa ku jira |
|---|---|
| `src/api/` | Wicitaanka backend-ka oo dhan. Meel kasta: `import { api } from "@/api"` → `api.auth.login()`, `api.transactions.list()`, `api.admin.overview()` |
| `src/app/` | `App.jsx`, `providers.jsx` (Theme, Query, Auth, Toaster, Devtools) iyo `router.jsx` |
| `src/auth/` | `AuthProvider`, `useAuth`, `session-sync`, cookie-session state, `guards` (ProtectedRoute, PublicOnlyRoute, RequireRole), `useIdleTimeout` |
| `src/features/` | Bog kasta + qaybihiisa: `auth`, `dashboard`, `transactions`, `reports`, `profile`, `admin`, `errors` |
| `src/components/ui/` | shadcn/ui (Button, Card, Dialog, Input, Table …) |
| `src/components/common/` | Qaybaha la wadaago (PageHeader, StatCard, EmptyState …) |
| `src/components/charts/` | Charts (Recharts) oo midabkooda ka qaata tokens |
| `src/hooks/` | TanStack Query hooks (`useMonthlySummary`, `useTransactions`, mutations …) |
| `src/layouts/` | `AuthLayout` (sign in/up), `AppLayout` (sidebar + topbar) |
| `src/config/` | `paths.js` (URL-yada), `navigation.js`, `env.js`, `currencies.js` |
| `src/Styles/index.css` | Midabada oo dhan (shadcn tokens) |

## 2. Routes-ka

| URL | Nooca | Faahfaahin |
|---|---|---|
| `/sign-in` | Public | Bog u gaar ah (route 1) |
| `/sign-up` | Public | Bog u gaar ah (route 2); labadooduba waxay isku xiran yihiin link |
| `/logout` | Dhammaan | Wuxuu server-ka ka codsadaa inuu nadiifiyo HttpOnly session cookies; cache-ka ayuu tirtiraa, kadib `/sign-in` ayuu kuu gudbiyaa |
| `/dashboard`, `/transactions`, `/reports`, `/profile` | Private | `ProtectedRoute` (authentication) |
| `/admin` | Private + Role | `RequireRole roles={["admin"]}` (authorization) → 403 haddii user caadi ah |
| `*` | – | 404 |

`/login` iyo `/register` hore way shaqeynayaan (redirect). Ku dar bog cusub: samee fayl feature ah, ku dar hal sadar `router.jsx`, hal `paths.js`, hal `navigation.js`.

## 3. Session cookie: sida login-ku u shaqeeyo

- Login ama Register marka uu guuleysto, backend-ku wuxuu soo saaraa JWT, laakiin **wuxuu ku diraa `pft_session` HttpOnly cookie**. JavaScript ma akhrin karo JWT-ga.
- `pft_session`: `HttpOnly`, `SameSite=Strict`, `Secure` marka `NODE_ENV=production`, `Path=/`.
- **"Keep me signed in" ON**: cookie-ga waxaa loo dejiyaa inuu ku dhaco waqtiga JWT-ga.
- **OFF**: browser-session cookie ayuu noqdaa, wuxuuna caadi ahaan dhammaadaa marka browser session-ka la xiro.
- `pft_csrf` waa cookie la akhrin karo, balse waxa ku jira CSRF nonce saxiixan. Mutations-ka authenticated (POST/PUT/DELETE) waa inay ku daraan isla qiimaha `X-CSRF-Token` header-ka.
- Marka app-ku furmo ama refresh la sameeyo, `AuthProvider` wuxuu weydiiyaa `/api/auth/profile` si server-ku u xaqiijiyo cookie-ga.
- `localStorage` kuma jiro JWT. App-ku wuxuu tirtiraa `pft_auth_token` kii noocyadii hore si uusan uga harin browser storage.
- Sign out wuxuu server-ka ka codsadaa inuu tirtiro cookies-ka, wuxuuna nadiifiyaa React Query cache. Tabs-ka kale waxay helaan ogeysiin aan credential sidin, kadibna session-ka ayay server-ka ka hubiyaan.
- JWT expiration, 401, 30 daqiiqo inactivity (`VITE_IDLE_TIMEOUT_MINUTES`) iyo **Sign out of all devices** waxay dhammeeyaan session-ka.
- Digniin "Stay signed in?" waxay soo baxdaa `VITE_IDLE_WARNING_SECONDS` ka hor timeout-ka.

## 4. Amniga (waxa la sameeyay)

Client: guards (Protected/PublicOnly/Role), redirect-ka `from` waa la nadiifiyaa (open-redirect), 401 hal meel ayaa lagu maamulaa, cache-ka waa la tirtiraa marka account la beddelo, CSV export wuxuu ka hortagaa formula injection, form validation (react-hook-form + zod), password strength + confirm.

Backend: JWT `HS256` + issuer/audience waxaa lagu hayaa HttpOnly cookie; `tokenVersion` wuxuu revoke-gareeyaa sessions-kii hore; CSRF double-submit cookie waa HMAC-saxiixan; login timing-safe; password policy; login limiter (10 fashil/15 daqiiqo); uploads-ku waxay hubiyaan file signature (ma aha MIME keliya); 5xx errors production-ka waa generic; CSP adag (scripts `self` keliya; `/docs` oo keliya ayaa la dabciyay); `Cache-Control: no-store` API-ga; Permissions-Policy; JSON limit 100kb; `/docs` waa off production ilaa `ENABLE_API_DOCS=true`.

**Ogow:** session-yadii hore ee lagu kaydin jiray browser storage hadda looma akhrinayo. App-ku wuxuu nadiifiyaa `pft_auth_token` key-ga hore; dadka isticmaala waa inay hal mar dib u login sameeyaan si server-ku u dejiyo cookie-yada cusub.

## 5. Devtools

`@tanstack/react-query-devtools`: badhanka geedka palm (hoos-bidix) wuxuu muujiyaa requests-ka, cache-ka iyo mutations-ka. Waxaa la rarayaa **development** keliya (`npm run dev`), production build-ka kuma jiro.

## 6. Midabada

Beddel `--primary`, `--background` … `index.css` (`:root` iyo `.dark`). Component kasta waxa uu isticmaalaa tokens (`bg-primary`, `text-muted-foreground`), sidaa darteed hal meel ayaa wax lagu beddelaa. Dark mode: badhanka qorraxda/dayaxa Topbar-ka ama Profile → Theme.

## 7. Amarro

```bash
npm run install:all   # root + frontend
npm run dev           # API + Vite
npm run lint          # ESLint
npm run build         # production build
npm test              # backend utility/security tests
```
