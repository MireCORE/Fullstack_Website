# Vercel Full-Stack Deployment (Af-Soomaali)

Mashruucan waxaa lagu deploy-gareynayaa hal Vercel Project iyo hal domain:
- React + Vite frontend (static files on Vercel CDN)
- Express API (one Vercel Function)
- MongoDB Atlas (database)

## 1. GitHub branch

Isbeddellada Vercel waxaa marka hore lagu diyaariyaa branch gaar ah si loo tijaabiyo. Marka Pull Request-ka la hubiyo oo la merge-gareeyo, Vercel wuxuu isticmaali karaa `main` oo keliya. Uma baahnid deployment branch joogto ah.

## 2. Vercel Project Settings

Ku xiro GitHub repository-ga `MireCORE/Fullstack_Website`. Marka isbeddelladan la merge-gareeyo, dooro `main` sida Production Branch.

| Setting | Qiimaha |
|---|---|
| Root Directory | `./` |
| Framework / Application Preset | `Express` |
| Install Command | `npm run vercel:install` |
| Build Command | `npm run build` |
| Output Directory | `public` |
| Development Command | `npm run dev` (ikhtiyaari) |

Root `src/index.js` wuxuu export-gareeyaa Express app-ka. Vercel wuxuu u adeegsadaa Express Function. Vite wuxuu Frontend-ka ku dhisaa root `public/`; Vercel CDN ayaa u adeegta static assets-ka. Express fallback-ku wuxuu soo celiyaa `public/index.html` marka React Router route sida `/dashboard` si toos ah loo furo. Faylka `public/index.html` waxaa si gaar ah loogu daray Function bundle-ka.

Vercel wuxuu iska indhatiraa `express.static()` marka la deploy-gareeyo; sidaas darteed static assets-ka waxaa laga adeegaa root `public/`, ma aha Express middleware. Express fallback-ku wuxuu u adeegaa index file-ka routes-ka React Router ee aan static file ahayn.

## 3. Environment Variables (Production)

Ku dar Vercel → Project → Settings → Environment Variables, dooro Production (iyo Preview haddii aad tijaabinayso Preview Deployments):

- `NODE_ENV` = `production`
- `MONGO_URI_PRO` = MongoDB Atlas URI ee database-ka demo/production
- `JWT_SECRET` = secret cusub oo random ah, ugu yaraan 32 characters
- `JWT_EXPIRES_IN` = `1d`
- `ENABLE_API_DOCS` = `false`
- `MONGO_SERVER_SELECTION_TIMEOUT_MS` = `15000` (ikhtiyaari)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` = kaliya haddii profile picture upload la adeegsanayo

Ha gelin `AUTH_COOKIE_SECURE=false`; HTTPS production-ka Vercel wuxuu u baahan yahay Secure cookies. Ha ku darin `VITE_API_BASE_URL`; frontend iyo API waxay wadaagaan isla origin, API calls-kuna waa relative `/api/...`. Ha gelin secrets gudaha `VITE_*` variables.

## 4. MongoDB Atlas

Hubi in Atlas database user-ka iyo Network Access ay oggol yihiin connections ka yimaada Vercel deployment-ka. Vercel egress IP-yadu waxay ku xirnaan karaan plan/region, sidaas darteed haddii MongoDB timeout ama IP-not-allowed error yimaado, eeg Vercel egress IP support ee plan-kaaga iyo Atlas Network Access. Ha u furin `0.0.0.0/0` si joogto ah.

## 5. Tijaabada kadib Deploy

1. Fur `/health`; jawaabtu waa inay noqotaa HTTP 200 oo `database.status` yahay `connected`.
2. Fur `/`, kadib si toos ah u fur `/dashboard` oo samee refresh.
3. Tijaabi Register, Login, Profile iyo Logout.
4. Tijaabi transaction create/update/delete.
5. Tijaabi profile-picture upload haddii Cloudinary credentials la dejiyey.
6. Ka eeg Vercel Runtime Logs haddii wax fashilmaan.

Swagger `/docs` production-ka waa dansan yahay ilaa `ENABLE_API_DOCS=true` si ula kac ah loo dejiyo.

## 6. Xusuusin ku saabsan exercise-kan

Rate limiting-ku wuxuu adeegsadaa in-memory store. Vercel Functions waa serverless oo instance-yadu ma wadaagaan memory; tani waa ku filan tahay tijaabada/barashada, laakiin ma aha shared rate limiting. Function-ku sidoo kale ma aha server joogto u socda sida Render Web Service.
