# Personal Finance Tracker — Hagaha bilowga

Mashruucan waa MERN Full-Stack application: React + Vite ayaa ah Frontend-ka, Node.js + Express ayaa ah Backend-ka, MongoDB Atlas-na waa Database-ka. Frontend-ku wuxuu isticmaalaa Tailwind CSS 4 si loo dhiso styles-ka, TanStack React Query 5-na wuxuu maamulaa xogta API-ga, cache-keeda iyo mutations-ka.

## 1. Diyaari `.env`

Adigoo jooga main project folder-ka, fur PowerShell:

```powershell
Copy-Item .env.example .env
```

Fur `.env`, kadib geli MongoDB Atlas connection strings-kaaga iyo JWT secret-kaaga. Ku dar Cloudinary credentials haddii aad rabto profile-picture upload. `.env` ha gelin GitHub.

Isticmaal:

```dotenv
NODE_ENV=development
PORT=5000
MONGO_URI_DEV=...
MONGO_URI_PRO=...
JWT_SECRET=...
JWT_EXPIRES_IN=1d
# Kaliya local production test oo HTTP ah; hosting HTTPS ah ha u dhigin false.
AUTH_COOKIE_SECURE=
```

Hubi in IP address-kaaga lagu daray MongoDB Atlas → Security → Network Access.

## 2. Ku rakib dependencies

```powershell
npm run install:all
```

Command-kan wuxuu isticmaalaa `npm install` si uu u cusboonaysiiyo lockfile-yada markii dependencies cusub lagu daro. React Query iyo Tailwind waxay ku jiraan `frontend/package.json`. Ha isticmaalin `npm ci` ilaa aad marka hore samayso `npm run install:all`.

## 3. Bilow Frontend iyo Backend

```powershell
npm run dev
```

Root command-kan wuxuu adeegsanayaa Concurrently si uu isku mar u bilaabo Backend (`dev:api`) iyo Frontend (`dev:web`). Hal mar oo `Ctrl+C` ah ayaa labadaba joojinaya.

- Frontend: http://127.0.0.1:5173
- Backend: http://localhost:5000
- Swagger: http://localhost:5000/docs
- Health: http://localhost:5000/health

Fur Frontend-ka si aad u isticmaasho app-ka. Swagger waa dokumentiga API-ga oo keliya.

## 4. Tailwind CSS iyo React Query

- Tailwind CSS 4 waxaa lagu xiraa Vite plugin-ka `@tailwindcss/vite`; CSS utilities-ka waxaa laga heli karaa qaybaha React.
- Midabada waxay ku jiraan `frontend/src/Styles/index.css` oo ah shadcn tokens (light iyo dark mode).
- React Query `QueryClientProvider` wuxuu ku jiraa `main.jsx`.
- Queries-ka Dashboard, Transactions, Reports, Admin iyo Profile waxay isticmaalaan cache keys.
- Marka transaction la abuuro, la beddelo ama la tirtiro, React Query wuxuu invalidation ku sameeyaa finance cache si bogagga kale ay xogta cusub u soo qaataan.
- Query cache-ka waa la nadiifiyaa marka user-ku logout sameeyo si xogta users kala duwan aanay isugu dhex milmin.

## 5. Shaqooyinka Frontend-ka

- **Overview:** net cash flow, income, expenses, savings rate, charts iyo recent transactions.
- **Transactions:** ku dar, wax ka beddel, tirtir, raadi, filter garee, bogag u kala qaad, kana soo dejiso CSV-ga bogga hadda muuqda.
- **Reports:** warbixinta bisha, isbarbardhigga lixda bilood iyo qaybaha kharashka.
- **Profile & preferences:** macluumaadka account-ka, sawirka profile-ka iyo display currency.
- **Admin overview:** waxaa arki kara oo keliya account leh role `admin`.

## 6. Build iyo production

```powershell
npm run build
$env:NODE_ENV="production"
# Haddii aad localhost ku tijaabinayso HTTP, .env-ga local ku dhig AUTH_COOKIE_SECURE=false.
npm start
```

Express wuxuu adeegayaa React build-ka iyo API-ga hal origin. Render ama Node.js host kale, isticmaal build command `npm ci --include=dev && npm ci --prefix frontend --include=dev && npm run build`, start command `npm start`, kuna dar production MongoDB URI iyo JWT secret gudaha environment variables-ka host-ka. Liiska tallaabooyinka deployment-ka ka eeg `docs/DEPLOYMENT-CHECKLIST-SO.md`.

## 7. Vercel full-stack deployment

Deployment-ka Vercel wuxuu isticmaalaa hal project iyo hal domain oo frontend-ka iyo API-ga wada shaqeeya. Ka hor inta aadan deploy-gareyn, hubi in `MireCORE/Fullstack_Website` branch-ka `main` uu leeyahay Vercel files-ka kadib merge.

Vercel Project Settings:
- Root Directory: repository root (`./`)
- Framework Preset: `Express`
- Node.js Version: `24.x`
- Install Command: `npm run vercel:install`
- Build Command: `npm run build`
- Output Directory: default/blank (ha ku qorin `public`)
- Production Branch: `main`

Vercel Environment Variables-ka ugu muhiimsan waa `NODE_ENV=production`, `MONGO_URI_PRO`, iyo `JWT_SECRET`. Ku dar `JWT_EXPIRES_IN=1d` iyo `ENABLE_API_DOCS=false`. Cloudinary variables-ka waa ikhtiyaari haddii aan profile-photo upload la adeegsanayn. Ha gelin secrets gudaha `VITE_*` variables, hana dejin `AUTH_COOKIE_SECURE=false` production-ka.

Faahfaahinta Atlas, routing-ka React Router, iyo tijaabooyinka deploy kadib ka eeg `docs/VERCEL-DEPLOYMENT-SO.md`.

## 8. Haddii dhibaato timaaddo

- `MongoDB Atlas` connection error: hubi IP Access List, Database User credentials, iyo `MONGO_URI_DEV` ama `MONGO_URI_PRO` ee ku habboon `NODE_ENV`.
- `JWT_SECRET` error: geli secret dheer oo ugu yaraan 32 characters ah.
- Cloudinary upload error: hubi saddexda Cloudinary environment variables.
- Vite proxy error: hubi in Backend-ka `http://localhost:5000` uu si guul leh u bilaabmay.
- `npm run build` error: hubi in `npm run install:all` uu dhammaaday; haddii Tailwind ama React Query aan la helin, mar kale samee `npm run install:frontend`.

## 9. Ammaanka iyo xadka exercise-ka

- JWT-ga waxaa lagu diraa HttpOnly cookie; browser JavaScript ma akhrin karo mana kaydinayo token-ka.
- POST/PUT/DELETE requests-ka authenticated waxay adeegsadaan CSRF token header.
- Profile upload wuxuu hubiyaa nooca file-ka iyo signature-ka gudaha file-ka; xadka waa 4 MB.
- Amount-ku waa inuu lahaadaa ugu badnaan laba decimal places, income-na positive, expense-na negative ayuu ku kaydsamaa.
- Currency preference-ku wuxuu beddelaa formatting-ka oo keliya; ma jiro real currency conversion.
- Mashruucani waa exercise waxbarasho, ma aha adeeg lagu kaydiyo xog maaliyadeed oo dhab ah.

Ha gelin `.env`, MongoDB passwords, JWT secrets, Cloudinary API secrets ama `node_modules` GitHub. Ha u oggolaan database-kaaga IP kasta (`0.0.0.0/0`) si joogto ah.

## 10. Tijaabooyinka iyo security improvements

Ka hor inta aadan exercise-ka ku deploy-gareyn staging:

```powershell
npm test
npm run lint
npm run build
```

Authentication-ku hadda wuxuu adeegsadaa `pft_session` HttpOnly cookie. JWT laguma kaydiyo localStorage ama sessionStorage. Browser-ku wuxuu u diraa `X-CSRF-Token` dhammaan requests-ka authenticated ee xogta beddela. Profile upload-na wuxuu xaqiijiyaa file signature-ka server-ka.

Amounts-ka backend-ku wuxuu ku xaddidayaa laba decimal places iyo maximum `1,000,000,000`. Tani waxay ku habboon tahay demo exercise, balse ma aha accounting-grade Decimal128 implementation. Currency preference-ku waa display formatting oo keliya.

### Tijaabo gacanta ah

1. Samee account cusub, kadib refresh samee: waa inaad wali login ku jirtaa.
2. Ka eeg DevTools → Application → Cookies: `pft_session` waa inuu noqdaa HttpOnly; JWT-ga waa inuusan ka muuqan localStorage ama sessionStorage.
3. Samee income `10.25` iyo expense `-4.25` API ahaan; samee tijaabo `1.005` ah oo la diidayo.
4. Isku day inaad upload-gareyso PDF lagu beddelay magaca `.jpg`; server-ku waa inuu diido.
5. Sign out samee, kadib refresh `/dashboard`; waa inuu ku celiyo sign-in.
6. Fur laba browser tabs: marka mid laga sign-out gareeyo, kan kale waa inuu session-kiisa dib u xaqiijiyaa.
