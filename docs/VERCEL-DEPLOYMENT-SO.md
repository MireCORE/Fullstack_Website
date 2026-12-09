# Vercel Full-Stack Deployment (Af-Soomaali)

Mashruucan wuxuu adeegsanayaa **hal Vercel Project iyo hal domain**:

- React + Vite: static assets-ka waxaa laga adeegaa Vercel CDN.
- Express: API-ga iyo React Router fallback-ku waxay ku shaqeeyaan hal Vercel Function.
- MongoDB Atlas: database-ka.

## 1. Qaab-dhismeedka GitHub

Repository-ga saxda ah waa `MireCORE/Fullstack_Website`. **`main` waa production branch-ka**. Branch kale looma baahna marka isbeddellada deployment-ka la merge-gareeyo.

## 2. Vercel Project Settings

Marka GitHub repo-ga lagu xiro Vercel, isticmaal settings-kan:

| Setting | Qiimaha |
|---|---|
| Root Directory | `./` (repository root) |
| Framework Preset | `Express` |
| Node.js Version | `24.x` |
| Install Command | `npm run vercel:install` |
| Build Command | `npm run build` |
| Output Directory | **Default / blank** — ha ku qorin `public` |
| Production Branch | `main` |

**Sababta Output Directory loo banneynayo:** Vercel Express framework-ku wuxuu si toos ah u raadiyaa Express entry point-ka, halka root `public/` ay u tahay static assets directory. Marka `Output Directory` lagu khasbo `public`, Vercel wuxuu u qaadan karaa in deployment-ku yahay static output oo keliya, taas oo khilaafsan Express Function-ka.

## 3. Sida frontend iyo backend isu waafaqaan

- `src/index.js` wuxuu default-export-gareeyaa Express app-ka ku jira `backend/app.js`. Vercel wuxuu aqoonsadaa `src/index.js` inuu yahay Express entry point.
- `npm run build` wuxuu Vite frontend-ka ku dhisaa root-ka `public/`.
- Vercel CDN ayaa si toos ah u adeegta faylasha ku jira root `public/`. Vercel ma adeegsado `express.static()` si uu static assets u bixiyo.
- `vercel.json` wuxuu Function bundle-ka ku daraa `public/index.html`, si Express fallback-ku ugu celiyo index-ka marka React Router path sida `/dashboard` si toos ah loo furo ama la refresh-gareeyo.
- API routes-ku waxay ku jiraan isla origin-ka: `/api/...`. **Ha dejin `VITE_API_BASE_URL` production-ka**, hana u baahnayn CORS domain kale.

## 4. Environment Variables

Vercel → Project → Settings → Environment Variables. Variables-kan ku dar Production, iyo Preview marka Preview Deployments la adeegsanayo:

| Key | Qiime / ujeeddo |
|---|---|
| `NODE_ENV` | `production` |
| `MONGO_URI_PRO` | MongoDB Atlas connection string-ka database-ka production |
| `JWT_SECRET` | Secret random ah, ugu yaraan 32 characters |
| `JWT_EXPIRES_IN` | `1d` |
| `ENABLE_API_DOCS` | `false` |
| `MONGO_SERVER_SELECTION_TIMEOUT_MS` | `15000` (ikhtiyaari) |
| `CLOUDINARY_CLOUD_NAME` | Ikhtiyaari; profile image upload |
| `CLOUDINARY_API_KEY` | Ikhtiyaari; profile image upload |
| `CLOUDINARY_API_SECRET` | Ikhtiyaari; profile image upload |

Ha dejin `AUTH_COOKIE_SECURE=false` ee production-ka. HTTPS-ka Vercel wuxuu u baahan yahay Secure cookies. Ha ku darin secrets gudaha `VITE_*` variables, sababtoo ah kuwaas waxaa lagu dhex daraa frontend-ka browser-ka.

## 5. MongoDB Atlas Network Access

Vercel Functions waxay isticmaalaan outbound IP addresses is beddeli kara. Dukumentiga MongoDB ee Vercel integration-ku wuxuu sheegayaa in xiriir toos ah oo Atlas loo sameeyo uu u baahan karo Atlas IP Access List oo oggolaanaya `0.0.0.0/0`. Tani waxay ka dhigan tahay in network layer-ku ka oggolaanayo IP kasta inuu isku dayo xiriir; **ma beddelayso baahida username/password iyo database permissions**.

Marka aad isticmaasho habkan:

1. Samee database user u gaar ah application-kan.
2. Sii oo keliya `readWrite` access database-ka `personal_finance_tracker`; ha siin `Atlas admin` ama `readWriteAnyDatabase` haddii aan loo baahnayn.
3. Isticmaal password adag oo gaar ah, ku kaydi connection string-ka Vercel Environment Variables oo keliya.
4. Ha gelin xog maaliyadeed oo dhab ah mashruucan; waa exercise waxbarasho.

Haddii aadan rabin `0.0.0.0/0`, waxaad u baahan tahay hab networking oo bixiya egress IP la og yahay, sida Vercel Static IPs ee qorshaha taageera, ama waddo kale oo private/network integration ah. Ha qiyaasin IP address aad Atlas ku darto.

## 6. Deploy kadib hubinta

1. Fur `/` oo hubi in React frontend-ku soo baxo.
2. Fur `/dashboard` si toos ah, kadib refresh samee; waa inuu ku noqdaa isla React page-ka.
3. Fur `/health`; marka `MONGO_URI_PRO` sax yahay, waa inuu soo celiyo HTTP 200 iyo `database.status: connected`.
4. Tijaabi Register, Login, Profile iyo Logout.
5. Tijaabi transaction create/update/delete.
6. Tijaabi profile-photo upload haddii Cloudinary variables la dejiyey.
7. Haddii wax fashilmaan, Vercel → Deployments → build/runtime logs ka eeg.

Swagger `/docs` production-ka waa dansan yahay ilaa `ENABLE_API_DOCS=true` si ula kac ah loo dejiyo.

## 7. Xaddidaadaha exercise-kan

Rate limiter-ku wuxuu adeegsadaa in-memory store; Vercel serverless instances ma wadaagaan memory. Tani waa ku filan tahay tijaabada/barashada, balse ma aha shared rate limiting. Mashruucani sidoo kale ma aha adeeg production finance ah, mana habboona in lagu kaydiyo xog maaliyadeed ama xog xasaasi ah oo dhab ah.
