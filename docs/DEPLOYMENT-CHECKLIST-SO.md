# Personal Finance Tracker — Checklist-ka Full-Stack Deployment

> **Xusuusin:** Mashruucani waa exercise waxbarasho. Ku isticmaal demo data oo keliya; ha gelin xog maaliyadeed ama xog shakhsiyeed oo dhab ah.

## 1. Hubinta kombiyuutarkaaga

Node.js waa inuu noqdaa `22.12` ama ka cusub, kana hooseeyaa `27` sida ku qoran `package.json`.

Marka hore samee clean install adigoo jooga project root:

```powershell
npm ci --include=dev
npm ci --prefix frontend --include=dev
```

Kadib:

```powershell
npm test
npm run lint
npm run build
```

Dhammaan amarrada waa inay dhammaadaan iyaga oo aan error lahayn. Haddii aad beddeshay packages, cusboonaysii lockfiles-ka adigoo adeegsanaya `npm run install:all`, dib u tijaabi, kadibna commit garee labada lockfile.

## 2. `.env` iyo secrets

1. Samee `.env` adigoo ka copy-gareynaya `.env.example`.
2. Geli `MONGO_URI_DEV`, `MONGO_URI_PRO` iyo `JWT_SECRET`.
3. `JWT_SECRET` ha noqdo random secret ugu yaraan 32 characters ah.
4. Cloudinary variables ku dar keliya haddii profile-image upload aad tijaabinayso.
5. `.env` ha gelin GitHub. Commit garee `.env.example` oo placeholders keliya leh.
6. Public deployment-ka ha dejin `AUTH_COOKIE_SECURE=false`; ka tag madhan si production cookies-ku u noqdaan Secure.

Secret tusaale ahaan Windows PowerShell waxaad ku abuuri kartaa:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Ha adeegsan qiimaha tusaalaha ee meel furan; ku keydi host Environment Variables.

## 3. MongoDB Atlas

1. Samee database gaar u ah demo production, tusaale `personal_finance_tracker_demo`.
2. Samee Database User gaar ah oo leh rukhsad `readWrite` oo keliya database-kaas.
3. Hubi in password-ka special characters leh lagu URL-encode gareeyey connection URI-ga.
4. Atlas Network Access ku dar outbound IP addresses-ka hosting provider-ka ee service-kaaga.
5. Ha u isticmaalin `0.0.0.0/0` sidii xal joogto ah.
6. Ka hor inta aadan tijaabin, hubi in `MONGO_URI_PRO` uu tilmaamayo database-ka demo production, ee uusan tilmaamayn database dhab ah oo kale.

## 4. GitHub

1. Hubi `git status` iyo in `.env`, `node_modules`, `frontend/dist` aysan ku jirin files-ka la commit-gareynayo.
2. Commit garee source code-ka, root `package-lock.json`, iyo `frontend/package-lock.json`.
3. Push garee repository-ga GitHub.
4. Ha ku qorin MongoDB URI, JWT secret ama Cloudinary secrets README, Git history ama issue tracker.

## 5. Render — hal Full-Stack Web Service

Render ku samee **Web Service** oo GitHub repository-gaaga ku xiran.

| Setting | Qiimaha |
|---|---|
| Runtime | Node |
| Root Directory | repository root (madhan) |
| Build Command | `npm ci --include=dev && npm ci --prefix frontend --include=dev && npm run build` |
| Start Command | `npm start` |
| Health Check Path | `/health` |

Ku dar Environment Variables:

```text
NODE_ENV=production
MONGO_URI_PRO=<Atlas production/demo URI>
JWT_SECRET=<random secret 32+ chars>
JWT_EXPIRES_IN=1d
ENABLE_API_DOCS=false
```

Cloudinary haddii loo baahan yahay:

```text
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

`PORT` host-ka ayaa dejinaya. `AUTH_COOKIE_SECURE` ha ka tagin ama ha ka dhigin `false` marka Render HTTPS domain la isticmaalayo.

## 6. Ka dib deployment

1. Sug in build-ku guuleysto.
2. Fur `https://<your-service-domain>/health`; JSON-ku waa inuu muujiyo `database.status: connected`.
3. Fur website-ka, samee demo account, kadib refresh samee.
4. DevTools → Application → Cookies ka hubi `pft_session`: `HttpOnly` iyo `Secure` waa inay enabled yihiin production-ka.
5. `localStorage` iyo `sessionStorage` ka hubi inaysan ku jirin JWT.
6. Tijaabi transaction add/edit/delete, filters, reports, profile page iyo route refresh sida `/dashboard`.
7. Tijaabi user caadi ah inuu helo 403 marka uu galo `/api/admin/overview`.
8. Tijaabi inuu user uusan arki karin transaction-ka user kale (samee laba demo account).
9. Tijaabi sawir sax ah, kadibna file PDF oo `.jpg` loo bixiyey; kan dambe waa in la diido.
10. Haddii wax walba shaqeeyaan, exercise deployment-ku wuu guuleystay.

## 7. Admin account

Samee user-kaaga adigoo isticmaalaya Register. Kadib `set-admin` script-ka ku orod adigoo si cad u dooranaya production config:

```powershell
$env:NODE_ENV="production"
npm run set-admin -- your-demo-email@example.com
```

Command-kan wuxuu adeegsanayaa `MONGO_URI_PRO`. Markuu guuleysto, sign out samee oo dib u sign in samee. Ha samayn public API route u oggolaanaya qof kasta inuu role-ka is beddelo.

## 8. Waxa exercise-kan aan weli qabanayn

- Email verification iyo password reset.
- Multi-instance/shared Redis rate-limit store.
- Full browser end-to-end test suite.
- MongoDB backup/restore rehearsal.
- Exact financial accounting (`Decimal128`/integer minor units); hadda `Number` ayaa loo adeegsanayaa exercise-ka, waxaana la xaddiday laba decimal places.
- Real currency conversion; display currency waa formatting kaliya.

Qodobadani waa waxbarasho dambe, mana aha in exercise-kan lagu tilmaamo banking-grade ama real financial service.
