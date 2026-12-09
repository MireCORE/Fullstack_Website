# Vercel Full-Stack Deployment (Somali)

Mashruucan waxaa loo habeeyey hal Vercel Project iyo hal domain:
- React + Vite frontend
- Express API as a Vercel Function
- MongoDB Atlas database

## Vercel Project Settings

Ku xiro repository-ga `MireCORE/Fullstack_Website`, branch-ka `main` marka pull request-kan la merge-gareeyo.

| Setting | Value |
|---|---|
| Root Directory | `./` |
| Framework Preset | `Express` haddii Vercel si toos ah u aqoonsado; haddii kale `Other` |
| Install Command | `npm run vercel:install` |
| Build Command | `npm run build` |
| Output Directory | `public` |
| Development Command | `npm run dev` |

Vite wuxuu build-ka ku soo saaraa root-ka `public/`; Vercel wuxuu u adeegaa static files-ka, halka root `app.js` uu u gudbiyo requests-ka Express app-ka.

## Environment Variables

Ku dar Production environment-ka Vercel:

- `NODE_ENV` = `production`
- `MONGO_URI_PRO` = MongoDB Atlas production/demo database URI
- `JWT_SECRET` = random secret cusub oo ugu yaraan 32 characters ah
- `JWT_EXPIRES_IN` = `1d`
- `ENABLE_API_DOCS` = `false`
- `MONGO_SERVER_SELECTION_TIMEOUT_MS` = `15000` (ikhtiyaari)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` = kaliya haddii profile-picture upload la isticmaalayo

Ha ku darin `AUTH_COOKIE_SECURE=false`. Production HTTPS ayuu Vercel adeegsadaa, cookie-ga Secure-na code-ku si toos ah ayuu u shidayaa.

Ha ku darin `VITE_API_BASE_URL`: Frontend-ka iyo API-gu waa same-origin, sidaas darteed API URL-ku waa relative.

Ha gelin `.env`, JWT secret ama MongoDB URI gudaha GitHub ama Vite `VITE_*` variables.

## MongoDB Atlas Network Access

Vercel serverless function egress IP-yadu waxay ku xirnaan karaan plan/region/configuration. Marka hore isku day deployment-ka. Haddii logs-ku muujiyaan MongoDB server-selection timeout ama IP not allowed, ka eeg Vercel egress IP support ee plan-kaaga iyo Atlas Network Access. Ha ku darin `0.0.0.0/0` adigoon fahmin in ay oggolaanayso IP kasta; tani waa kaliya tijaabo ku-meel-gaar ah oo leh database user gaar ah oo privileges-ku xaddidan yihiin, mana aha talo production ah.

## Kadib Deploy

1. Fur `https://YOUR_DOMAIN/health`. Waa inuu ku jawaabaa HTTP 200 iyo `database.status: connected`.
2. Fur website-ka root-ka iyo refresh ku samee route gudaha React Router ah.
3. Tijaabi Register, Login, Profile, Logout.
4. Tijaabi create/update/delete transaction.
5. Tijaabi profile upload haddii Cloudinary la dejiyey.
6. Hubi Vercel Runtime Logs haddii wax fashilmaan.

Swagger docs production-ka waa off. `/docs` waa inuu noqdaa mid aan la heli karin ilaa si ula kac ah loo shido.

## Xaddidaadaha exercise-kan

Rate limiting-ka hadda waa in-memory; Vercel Functions ma wadaagaan memory joogto ah. Tani waxay ku filan tahay exercise/demo, laakiin ma aha rate limiting la isku hallayn karo oo multi-instance ah. Sidoo kale Vercel Functions ma aha server joogto u socda sida Render Web Service.
