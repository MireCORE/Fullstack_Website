# React Router + shadcn/ui — Hagaha Waxbarashada (Af-Soomaali)

**Mashruuc:** Personal Finance Tracker  
**Ujeeddo:** Inaad fahamto routing-ka bogagga, sida shadcn/ui loo isticmaalo, sida template diyaar ah loo soo geliyo, iyo sida aad adigu ugu dabaqi karto mashruucaaga.  
**Heerka:** Bilow ilaa heer dhexe  
**Dib-u-eegis:** 28 November 2026

---

## 1. Maxaan ku soo kordhinay mashruuca?

Waxaan ku darnay laba qalab oo shaqooyin kala duwan qabta:

| Qalabka | Shaqadiisa | Tusaale mashruuca |
|---|---|---|
| **React Router** | Wuxuu maamulaa bogagga iyo URL-yada website-ka. | `/dashboard`, `/transactions`, `/reports`, `/profile`, `/admin` |
| **shadcn/ui** | Wuxuu kuu keenayaa qaybo UI ah oo qurux badan, dib loo isticmaali karo, lana habayn karo. | Button, Card, Badge, Avatar, Dialog, Sidebar, Table |

Ha isku khaldin saddexdan:

- **React Router:** boggee ayaa la tusayaa marka URL gaar ah la furo?
- **TanStack React Query:** xogtee ayaa API-ga laga soo qaadayaa, goormee la cusboonaysiinayaa, sideese loo kaydinayaa?
- **shadcn/ui:** qaybta muuqata (Button, Card, Dialog iwm.) sidee loo dhisayaa oo loo qurxinayaa?

Tusaale: marka aad gasho `/transactions`, React Router wuxuu furayaa Transactions page. Page-kaasi wuxuu React Query ku soo qaadanayaa transactions-ka API-ga. Kadibna shadcn Card, Button iyo Table ayaa loo adeegsan karaa bandhiggooda.

## 2. Qaab-dhismeedka hadda jira

Mashruucu wuxuu weli isticmaalayaa React + Vite, Tailwind CSS v4, Express API iyo MongoDB. Waxaan ku darnay:

- `react-router` — routing-ka React.
- `shadcn` — CLI-ga lagu soo geliyo components iyo blocks.
- `@base-ui/react` — primitives-ka UI ee uu isticmaalo qaabka Base Nova ee shadcn.
- `class-variance-authority` — kala duwanaanshaha component-ka, sida button primary/outline/destructive.
- `cn` — isku-darka Tailwind class names.
- `lucide-react` — icons-ka cusub ee shadcn components.
- `tw-animate-css` — animation utilities.

Project-kan waxaa loo dejiyey **JavaScript / JSX**, ma aha TypeScript. Faylasha cusub ee components-ka waa `.jsx`, `components.json`-kana waxaa ku jira `"tsx": false`.

## 3. React Router — fahamka aasaasiga ah

### 3.1 Waa maxay Route?

Route waa xeer isku xira URL iyo component/page. Tusaale ahaan:

```jsx
<Route path="dashboard" element={<Dashboard />} />
<Route path="transactions" element={<TransactionsPage />} />
```

Macnaha:

- Marka qofku joogo `/dashboard`, `Dashboard` ayaa muuqanaya.
- Marka qofku joogo `/transactions`, `TransactionsPage` ayaa muuqanaya.

Hadda mashruucaagu wuxuu adeegsadaa URL-yo dhab ah sida `/reports`, mana isticmaalo hash navigation sida `#/reports`.

### 3.2 BrowserRouter — meesha routing-ku ka bilaabmo

Faylka: `frontend/src/main.jsx`

```jsx
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </BrowserRouter>,
);
```

`BrowserRouter` wuxuu React Router siinayaa awood uu ku akhriyo oo ku beddelo URL-ka browser-ka. Waa inuu ku wareegsan yahay component-ka isticmaalaya `Routes`, `Route`, `NavLink` ama hooks-ka Router-ka.

### 3.3 Routes iyo Route

Faylka: `frontend/src/App.jsx`

```jsx
<Routes>
  <Route path="/login" element={<AuthPage />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/transactions" element={<TransactionsPage />} />
</Routes>
```

`Routes` wuxuu kala doortaa route-ka ku habboon URL-ka. `Route` kasta wuxuu qeexayaa URL iyo component-ka la tusayo.

### 3.4 Routes-ka mashruucaaga

| URL | Page | Yaa geli kara? |
|---|---|---|
| `/login` | Login / Register | Qof aan weli gelin |
| `/dashboard` | Overview | User gelay |
| `/transactions` | Transactions | User gelay |
| `/reports` | Reports & insights | User gelay |
| `/profile` | Profile & preferences | User gelay |
| `/admin` | Admin overview | Admin oo keliya |

**Fiiro gaar ah:** ilaalinta route-ka ee frontend-ku waxay hagaajisaa khibradda isticmaalaha, balse ma aha amniga keliya. Backend-ka ayaa weli masuul ka ah in uu xaqiijiyo role-ka iyo oggolaanshaha request kasta oo xasaasi ah.

### 3.5 Layout iyo Outlet

App-ka wuxuu leeyahay `WorkspaceLayout`. Sidebar-ka iyo Topbar-ku hal mar ayay ku jiraan layout-ka, page-yada kala duwanna waxaa lagu beddelaa `<Outlet />`.

```jsx
function WorkspaceLayout() {
  return (
    <div>
      <AppSidebar />
      <Topbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
```

`Outlet` waa meesha page-ka child route-ka lagu sawirayo. Habkani wuxuu ka hortagayaa in Dashboard, Reports iyo Profile mid kasta dib u sameeyo Sidebar iyo Topbar.

### 3.6 NavLink, Link iyo useNavigate

**NavLink** waxaa loo adeegsadaa navigation-ka menu-ga. Wuxuu garan karaa link-ga hadda active-ka ah:

```jsx
<NavLink
  to="/reports"
  className={({ isActive }) => isActive ? "menu-link active" : "menu-link"}
>
  Reports
</NavLink>
```

**Link** waxaa loo adeegsadaa link caadi ah oo gudaha app-ka u socda:

```jsx
<Link to="/profile">Open profile</Link>
```

**useNavigate** wuxuu kuu oggolaanayaa inaad code-ka dhexdiisa ku beddesho page-ka, tusaale kadib login:

```jsx
const navigate = useNavigate();

function afterLogin() {
  navigate("/dashboard", { replace: true });
}
```

Mashruuca hadda jira wuxuu `useNavigate` u adeegsadaa login, logout iyo badhanka Profile-ka ee Topbar-ka.

### 3.7 Sida loo sameeyo page iyo route cusub

Tusaale tababar: ku dar page la yiraahdo Goals.

**Tallaabo 1 — Samee file-ka page-ka**

`frontend/src/pages/Goals.jsx`

```jsx
export default function GoalsPage() {
  return (
    <section className="page-stack">
      <h1 className="page-title">Savings goals</h1>
      <p className="page-description">
        Plan what you want to save for and track your progress.
      </p>
    </section>
  );
}
```

**Tallaabo 2 — Ku import-garee `App.jsx`**

```jsx
import GoalsPage from "./pages/Goals.jsx";
```

**Tallaabo 3 — Ku dar child route gudaha WorkspaceLayout**

```jsx
<Route path="goals" element={<GoalsPage />} />
```

**Tallaabo 4 — Ku dar menu-ga**

Array-ga `navigation` ku dar:

```jsx
{ id: "goals", label: "Savings goals", icon: "target" },
```

Markaas URL-ka `/goals` wuxuu furayaa page-ka Goals, menu-guna wuxuu noqonayaa active marka route-kaas la joogo.

## 4. shadcn/ui — fahamka aasaasiga ah

### 4.1 shadcn/ui ma aha theme keliya

shadcn/ui waa hab kuu soo gelinaya source code-ka UI components-ka gudaha mashruucaaga. Marka component la soo geliyo, faylkiisa waad akhrin kartaa, beddeli kartaa, una habayn kartaa design-kaaga. Ma aha in website-ka oo dhan lagu xiro hal template aan wax laga beddeli karin.

Tusaale:

```text
frontend/src/components/ui/
├── button.jsx
├── card.jsx
├── badge.jsx
├── avatar.jsx
├── input.jsx
├── label.jsx
├── separator.jsx
└── skeleton.jsx
```

Kuwani waa UI components-ka bilowga ah ee mashruuca hadda lagu daray. Marka dambe Dialog, Dropdown Menu, Sheet, Select, Tabs iyo Table waa lagu soo kordhin karaa CLI-ga.

### 4.2 components.json — dejinta shadcn

Faylka: `frontend/components.json`

Faylkani wuxuu CLI-ga u sheegaa:

- `style`: qaabka visual-ka la isticmaalayo (`base-nova`).
- `tsx: false`: in components-ku noqdaan JavaScript JSX, ee aysan noqon `.tsx`.
- `tailwind.css`: CSS-ka dhexe ee mashruuca — `src/Styles/index.css`.
- `aliases`: meelaha components, utilities, lib iyo hooks ku yaallaan.
- `iconLibrary`: icon library-ga la adeegsanayo.

Ha tirtirin ama ha beddelin aliases-ka si aan sabab lahayn; waxay CLI-ga ka caawinayaan inuu files-ka meel sax ah ku abuuro.

### 4.3 `@` alias — maxay tahay?

Faylka: `frontend/vite.config.js` iyo `frontend/jsconfig.json`

Halkii aad qori lahayd:

```jsx
import { Button } from "../../components/ui/button.jsx";
```

Waxaad qori kartaa:

```jsx
import { Button } from "@/components/ui/button";
```

`@` wuxuu matalaa `frontend/src`. Vite alias-ka ayaa ka caawinaya browser build-ka, `jsconfig.json`-kuna editor-ka ayuu u sheegaa meesha `@` tilmaamayo.

### 4.4 cn — isku-darka class names

Faylka: `frontend/src/lib/utils.js`

```js
export { cn } from "cn";
```

Tusaale isticmaal:

```jsx
import { cn } from "@/lib/utils";

<div className={cn("rounded-xl border p-4", isActive && "border-primary")} />
```

`cn` wuxuu kuu sahlayaa inaad isku darto class names joogto ah iyo kuwa condition ku xiran.

### 4.5 Sida shadcn Card loo isticmaalo

```jsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export function ExampleCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly budget</CardTitle>
        <CardDescription>Your current month at a glance.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Connect this area to real API data.</p>
      </CardContent>
    </Card>
  );
}
```

Qaybaha Card-ka:

- `Card`: sanduuqa guud.
- `CardHeader`: qaybta kore.
- `CardTitle`: cinwaanka.
- `CardDescription`: sharaxaadda yar.
- `CardContent`: xogta ama content-ka.
- `CardFooter`: qaybta hoose, sida actions ama links.

### 4.6 Button variants

```jsx
import { Button } from "@/components/ui/button";

<Button>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="outline">View details</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost" size="icon" aria-label="Open menu">...</Button>
```

`variant` wuxuu beddelaa muuqaalka button-ka. `size` wuxuu beddelaa cabbirka. Doorashada variant-ka ku habboon waxay ka caawisaa user-ka inuu kala garto action-ka muhiimka ah, action-ka caadiga ah iyo action-ka khatarta leh.

### 4.7 Components-ka hadda diyaarsan

| Component | Waxa loo adeegsado |
|---|---|
| `Button` | Save, Cancel, Add, Delete iyo actions kale |
| `Card` | Dashboard metrics, panels iyo content blocks |
| `Badge` | Status sida success, warning ama pending |
| `Avatar` | Sawirka ama initials-ka user-ka |
| `Input` | Text, email, password iyo inputs kale |
| `Label` | Magaca/tilmaanta input-ka |
| `Separator` | Kala qaybinta content-ka |
| `Skeleton` | Placeholder inta xogtu soo load-garayso |

Waxaa jira `Common.jsx` oo ah wrapper la jaanqaadaya components-ka hore ee app-ka. Tusaale ahaan pages-kii hore waxay sii wadan karaan isticmaalka `Button`, `Panel` iyo `Avatar` iyagoo aan mar keliya dib looga qorin.

## 5. Sida template diyaarsan loo soo qaato

### 5.1 Blocks iyo Components maxay ku kala duwan yihiin?

- **Component:** qayb yar oo gooni ah sida Button, Card ama Dialog.
- **Block:** layout weyn oo qaybo badan isku jira sida Dashboard, Sidebar, Login layout ama Data Table.
- **Template:** qaab website ama page ka ballaaran oo blocks iyo components badan leh.

Shadcn wuxuu leeyahay Blocks diyaar ah. Tusaale ahaan `dashboard-01` wuxuu ku siin karaa bilow dashboard layout; `sidebar-01` wuxuu kuu soo bandhigi karaa qaab sidebar ah.

### 5.2 Ka hor intaadan block soo gelin

Marka hore hubi project root-kaaga inaad ku jirto `frontend`:

```powershell
cd frontend
```

Eeg waxa shadcn kuu oggolaanayo:

```powershell
npx shadcn@latest --help
```

Soo geli block-ka dashboard:

```powershell
npx shadcn@latest add dashboard-01
```

Ama soo geli sidebar block:

```powershell
npx shadcn@latest add sidebar-01
```

CLI-gu wuxuu ku dari karaa files iyo dependencies. Akhri liiska files-ka uu taabanayo ka hor intaadan oggolaan overwrite. Haddii uu ku weydiiyo inuu file jira beddelo, ha dooran overwrite adigoon marka hore hubin waxa file-kaas qabto.

### 5.3 Sida template loogu xiro mashruucaaga si sax ah

Tusaale ahaan block-ka rasmiga ah `dashboard-01` wuxuu la yimaadaa Dashboard page, `app-sidebar`, chart, data table, section cards, site header iyo `data.json`. Taasi waxay kuu tusaysaa naqshad diyaarsan oo qaybo badan leh. Hase yeeshee page-ga sample-ka ku jira badanaa wuxuu leeyahay file path u gaar ah sida `app/dashboard/page.jsx` (ama `.tsx` iyadoo ku xiran CLI-ga), mana aha in si toos ah loogu qaato route-ka mashruucaaga.

**Muhiim:** `dashboard-01` kuma xirmayo React Router-kaaga si otomaatig ah. Marka block la soo geliyo:

1. Fiiri liiska files-ka uu CLI-gu abuuray.
2. Ka qaado page layout-ka oo geli ama la qabsii `frontend/src/pages/Dashboard.jsx`.
3. Components-ka guud u wareeji `frontend/src/components/` ama `frontend/src/components/ui/` meesha ku habboon.
4. React Router route-ka `/dashboard` ku sii hay `App.jsx`.
5. Ka saar import-ka sample `data.json` oo ku xiro React Query/API-ga mashruuca.

Template-yada qaarkood waxay la yimaadaan data tusaale ah (mock data), routes iyaga u gaar ah ama assumptions kale. Mashruucaaga waxaa hore ugu jira:

- React Router oo maamula URL-yada.
- React Query oo maamula xogta API-ga.
- Express backend iyo MongoDB oo ah source of truth.
- Profile, transactions, dashboard iyo reports pages hore u shaqaynaya.

Sidaas darteed:

1. Ka qaado template-ka layout-ka iyo muuqaalka aad jeceshahay.
2. Ka qaado Sidebar, Card, Chart ama Table component haddii uu ku habboon yahay.
3. Ku xiro page-ka hadda jira, hana abuurin API kale oo demo ah.
4. Xogta ku sii qaado `useQuery` iyo `api` modules-ka jira.
5. Ka saar ama ha isticmaalin tirooyinka demo-ga ee template-ka.
6. Ha beddelin authentication, transactions ama database logic sababta oo keliya ah in template uu leeyahay code tusaale ah.

**Tusaale:** Dashboard block-ka waxaad ka qaadan kartaa layout-ka, balse `Total income` waa inuu ka yimaadaa `summaryQuery.data` ee Dashboard page-kaaga, ma aha tiro demo ah oo ku jirta `data.json`.

## 6. Sida React Router, React Query iyo shadcn wada shaqeeyaan

Tusaale socodka marka user-ku furo Transactions:

```text
User wuxuu gujiyaa /transactions
           ↓
React Router wuxuu doortaa TransactionsPage
           ↓
TransactionsPage wuxuu React Query ku weydiiyaa xogta
           ↓
API service wuxuu request u diraa Express backend
           ↓
Backend wuxuu xogta ka soo qaadaa MongoDB
           ↓
React Query wuxuu helaa/cashe-gareeyaa jawaabta
           ↓
shadcn components ayaa xogta u muujiya user-ka
```

Doorka mid kasta waa gooni. Marka aad design beddelayso, isku day inaadan beddelin query keys ama API contracts ilaa ay jirto sabab shaqo oo cad.

## 7. Sida loo rakibo ama loo cusboonaysiiyo dependencies

Mashruuca root-kiisa (halka `package.json`-ka weyn yaallo) ka orod:

```powershell
npm run install:all
```

Kadib bilow labada adeeg:

```powershell
npm run dev
```

Hubi package-yada muhiimka ah:

```powershell
npm ls react-router shadcn @base-ui/react cn class-variance-authority
```

Hubi production build:

```powershell
npm run build
```

Haddii aad command-ka ka waddo gudaha `frontend`, marka hore hubi inaad ku jirto folder-ka saxda ah. `npm run dev` ee hal mar wada kicinaya backend iyo frontend waxaa laga ordaa root-ka project-ka.

## 8. Layliyo aad ku tababaranayso

Samee layliyadan mid-mid. Ha isku dayin inaad dhammaantood hal mar beddesho.

### Layli 1 — Route cusub

- Samee `Goals.jsx`.
- Ku dar import iyo route gudaha `App.jsx`.
- Ku dar `Goals` navigation array-ga.
- Hubi in `/goals` browser-ka ka furmayo.

### Layli 2 — Active navigation

- Isticmaal `NavLink`.
- Hubi in `isActive` uu menu-ga hadda furan u beddelo class `active`.
- Is barbar dhig `NavLink` iyo `<a href>` caadi ah.

### Layli 3 — Card cusub

- Samee component `BudgetSummaryCard.jsx`.
- Isticmaal `Card`, `CardHeader`, `CardTitle` iyo `CardContent`.
- Marka hore ku tijaabi xog aan xasaasi ahayn; kadib ku xiro data source saxda ah.

### Layli 4 — Button variants

- Samee Save button oo `default` ah.
- Samee Cancel button oo `outline` ah.
- Samee Delete button oo `destructive` ah.
- Sharax sababta Delete uusan u ahayn primary button.

### Layli 5 — Soo geli component kale

Tusaale ahaan Dialog:

```powershell
cd frontend
npx shadcn@latest add dialog
```

Kadib akhri file-ka uu CLI-gu soo geliyo. Faham `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle` iyo `DialogClose` ka hor intaadan ku darin project-ka.

## 9. Dhibaatooyinka caamka ah iyo xalalkooda

### A. `Failed to resolve import "react-router"`

Waxay badanaa ka dhigan tahay dependencies-ka lama rakibin ama terminal-ku folder khaldan ayuu joogaa.

```powershell
# Ka orod project root
npm run install:all
```

### B. `Failed to resolve import "@/components/..."`

Hubi:

- `frontend/vite.config.js` inuu leeyahay alias `@` oo tilmaamaya `src`.
- `frontend/jsconfig.json` inuu leeyahay `@/*` path.
- Import path-ku inuu la mid yahay magaca iyo xarafka waaweyn/yaryar ee folder/file-ka.

### C. CSS-ka shadcn ma muuqdo

Hubi in `frontend/src/main.jsx` uu import-gareeyo `./Styles/index.css`, CSS-kuna leeyahay Tailwind iyo shadcn imports-ka. Kadib orod `npm run dev` mar kale.

### D. Marka `/reports` la refresh-gareeyo 404 ayuu bixiyaa

Backend-ka mashruuca hadda wuxuu leeyahay SPA fallback oo `frontend/dist/index.html` u dira routes-ka website-ka. Haddii aad mustaqbalka frontend-ka iyo backend-ka ku martigeliso hosts kala duwan, static frontend host-ka waa in loo sameeyaa rewrite/fallback u dira `index.html`.

### E. Template-ku wuxuu beddelay data ama logic

Ha isticmaalin mock data-ga block-ka production ahaan. Soo celi xogta API-gaaga, kana ilaali in template-ku beddelo `queryKeys`, auth state, validation ama endpoints-kaaga.

### F. shadcn wuxuu rabaa inuu overwrite ku sameeyo file jira

Jooji oo akhri file-ka la beddelayo. Samee backup ama dooro inaad component cusub magac kale ku soo geliso. Ha ku degdegin overwrite.

## 10. Eray-bixin kooban

| Eray | Macne fudud |
|---|---|
| Route | Xeerka isku xira URL iyo page |
| Router | Qalabka maamula routes-ka |
| BrowserRouter | Router-ka isticmaala URL-ka browser-ka |
| Outlet | Meesha child page lagu soo bandhigo |
| NavLink | Link garan kara inuu active yahay |
| useNavigate | Hook kuu oggolaanaya inaad code-ka dhexdiisa route u beddesho |
| Component | Qayb UI ah oo dib loo isticmaali karo |
| Primitive | Qayb aasaasi ah oo interaction/accessibility bixisa |
| Block | Layout diyaarsan oo components badan isku jira |
| Template | Qaab bilow ah oo page ama website ah |
| Variant | Nooc muuqaal oo component ah |
| Alias | Magac gaaban oo folder tilmaamaya |
| Mock data | Xog tusaale ah oo aan database-kaaga ka iman |
| SPA fallback | Server-ka oo routes-ka frontend-ka u dira `index.html` |

## 11. Xiriiriyeyaasha rasmiga ah

- React Router: https://reactrouter.com/start/declarative/installation
- React Router routing: https://reactrouter.com/start/declarative/routing
- React Router NavLink: https://reactrouter.com/api/components/NavLink
- shadcn/ui Vite guide: https://ui.shadcn.com/docs/installation/vite
- shadcn/ui JavaScript guide: https://ui.shadcn.com/docs/javascript
- shadcn/ui components: https://ui.shadcn.com/docs/components
- shadcn/ui blocks: https://ui.shadcn.com/blocks
- shadcn/ui sidebar: https://ui.shadcn.com/docs/components/sidebar

---

## 12. Waxa aad hadda xasuusanayso

1. React Router wuxuu xukumaa **meesha** user-ku joogo.
2. React Query wuxuu xukumaa **xogta** page-ka.
3. shadcn/ui wuxuu xukumaa **qaybaha muuqda** ee page-ka.
4. Template waa bilow muuqaal, mana beddelayo API-gaaga ama database-kaaga.
5. Markaad page cusub samayso, ku dar file, import, Route iyo navigation link haddii loo baahdo.
6. Markaad component cusub keento, akhri code-ka iyo dependencies-kiisa ka hor intaadan adeegsan.

**Habka shaqada:** marka hore faham component-ka yar, kadib page-ka, ugu dambayn block/template dhan. Sidaas ayaad u baranaysaa adigoo aan burburin logic-ga mashruuca.
