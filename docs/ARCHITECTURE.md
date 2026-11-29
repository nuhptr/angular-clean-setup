# Arsitektur — MVVM + SOLID

Dokumen ini adalah **sumber kebenaran arsitektur** project. Aturan kerja, konvensi commit,
Git Flow, review comment, dan Modern Web Guidance ada di [`agents.md`](../agents.md).

Kondisi sekarang: Angular 22, struktur **flat** (`models/`, `data/`, `viewmodels/`, `views/`,
`routes/`), **PrimeNG 21** + Tailwind v4, dashboard bertema **HR**, dan HTTP repository dengan
mock API dari `public/data/*.json`.

## Stack

| Bagian | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Angular **22.3.x** + TypeScript **6.0.x** | Signal, `computed()`, `input()`/`output()`, `OnPush` |
| UI library | **PrimeNG 21** + `@primeuix/themes` (Aura) | Standalone (`primeng/*`) + `tailwindcss-primeui` |
| Styling | Tailwind **v4** utility | Tanpa CSS komponen; `@utility` bersama di `src/styles/shared.css` |
| Ikon | Inline SVG di template | Tanpa dependency ikon tambahan |
| Grafik | Chart.js 4 + `canvas` | Dibuat di `afterRenderEffect`, di-destroy saat component mati |
| Data | `HttpClient` baca `public/data/*.json` | Mock paling sederhana via helper `jsonData()`, tanpa interceptor |
| Config | `src/environments/environment*.ts` | `fileReplacements` untuk dev, token `APP_ENV` + `API_BASE_URL` |
| Package manager | Bun 1.4 (`bun.lock`) | Script npm tetap dipakai (`npm run build`, dll.) |
| Share | [Kiri](https://runkiri.com/) `kiri share 4200` | Port lokal → HTTPS publik; tanpa image/container |
| Test | Vitest lewat `ng test` | `npm test -- --watch=false` |

## Peta direktori

```text
.
├── agents.md                  Aturan kerja & konvensi
├── angular.json               Budget build, styles entry, fileReplacements
├── package.json / bun.lock    Dependensi & script
├── readme.md                  Panduan singkat project
├── docs/
│   ├── architecture.md        Dokumen ini
│   └── backend.md             Environment, CORS, error, pagination
├── public/
│   ├── data/                  Dummy payload (dashboard, employees, attendance, documents)
│   ├── fonts/ images/         Aset statis demo
│   └── manifest.json          Web manifest
└── src/
    ├── index.html             <html class="dark">
    ├── styles.css             Entry: Tailwind + primeui + @import modul styles
    ├── styles/
    │   ├── tokens.css         @theme inline + token :root / :root.dark
    │   ├── base.css           Reset @layer base
    │   ├── shared.css         @utility bersama + aturan tabel
    │   └── features/*.css     Style khusus per domain
    ├── environments/
    │   ├── environment.ts           Produksi
    │   ├── environment.development.ts  Dev (dipilih via fileReplacements)
    │   └── environment.model.ts     Kontrak Environment (hanya nilai publik)
    └── app/
        ├── app.ts / app.html             ROOT — RouterOutlet saja
        ├── app.config.ts                 Composition root: router, HttpClient, PrimeNG
        ├── app.routes.ts                 AppLayout parent + lazy children
        ├── core/
        │   ├── config/env.ts             Token APP_ENV + API_BASE_URL
        │   ├── errors/app.error.ts       AppError + errorMessage()
        │   ├── interceptors/             http-error
        │   ├── json-data.ts              helper mock: baca JSON + CRUD lokal
        │   └── types/paged.ts            PageRequest / Paged<T>
        ├── models/<domain>/              Entity + interface repository + InjectionToken
        ├── data/<domain>/                DTO, mapper, Http*Repository
        ├── viewmodels/                   Signal state + computed + use case
        ├── routes/<domain>.routes.ts     Lazy route + provider lokal
        ├── views/<domain>/               Page container + komponen presentasional
        ├── views/layout/                 Shell global: nav (fixed), header, footer
        ├── views/not-found/              Halaman 404
        └── shared/pipes/                 Pipe dumb reusable
```

## Alur data end-to-end

Urutan baca selalu mengikuti 5 folder yang sama:
**`routes/` (wiring DI) → `views/` (pemicu & UI) → `viewmodels/` (otak & state) → `models/` (kontrak) → `data/` (HTTP + mapper)**.

```text
Environment:
  src/environments/environment.ts | environment.development.ts (fileReplacements)
  └──▶ core/config/env.ts → token APP_ENV, API_BASE_URL (providedIn: 'root')
  └──▶ placeholder UI (appName, footer, texts) di-inject ke layout/page

Data (contoh /employees):
  1. app.routes.ts → AppLayout → loadChildren routes/employees.routes.ts
  2. routes/employees.routes.ts provides EMPLOYEE_REPOSITORY → HttpEmployeeRepository
  3. views/employees/employee-page.ts ngOnInit() → viewModel.load()
  4. viewmodels/employee.viewmodel.ts inject token → repository.listPaged(...)
  5. data/employees/http-employee.repository.ts → jsonData("/data/employees.json")
  6. JSON DTO dipetakan ke entity; pagination/CRUD dihitung lokal di repository
  7. data/employees/employee.mapper.ts → entity Employee → signal di ViewModel → View
```

## Pemetaan MVVM

| Peran | Folder | Isi | Tidak boleh |
| --- | --- | --- | --- |
| Model | `models/<domain>/` | Entity + interface + `InjectionToken` | Import Angular component, HTTP, layer atas |
| Model (data) | `data/<domain>/` | DTO, mapper, implementasi repository | Dikenal konkret oleh View/ViewModel |
| ViewModel | `viewmodels/` | Signal state, `computed()`, use case | Tahu DOM, template, atau komponen UI |
| View | `views/`, `views/layout/` | Shell, page, komponen presentasional | Fetch data langsung (container lewat ViewModel) |

Arah dependensi tetap ke dalam abstraksi:

```text
views (PrimeNG + Tailwind) → viewmodels → models (abstraksi)
                                              ▲
                                              │
                                     data (di-inject di route)
```

### Contoh alur employee

1. `views/employees/employee-page.ts` memanggil `viewModel.load()` di `ngOnInit()`.
2. `viewmodels/employee.viewmodel.ts` memegang `page`, `total`, `totalPages`, dan `query`.
3. `routes/employees.routes.ts` memetakan token ke `HttpEmployeeRepository` di `providers`.
4. `data/employees/http-employee.repository.ts` mengirim `?page=&pageSize=&query=` dan
   memetakan `items` DTO → entity lewat `employee.mapper.ts`.
5. `views/employees/employee-table.ts` hanya `input()`/`output()`, tidak inject ViewModel.

### Contoh alur dashboard (HR)

1. `views/dashboard/dashboard-page.ts` memanggil `viewModel.load()` lalu mengikat `period`,
   `kpis`, `activities`, `units`, dan `chartData()` ke child view.
2. `viewmodels/dashboard.viewmodel.ts` menyimpan snapshot HR dan turunan chart. Ganti
   `p-selectbutton` (Weekly/Monthly/Yearly) → `setPeriod()` → grafik kehadiran berubah.
3. `routes/dashboard.routes.ts` memasang `DASHBOARD_REPOSITORY` → `HttpDashboardRepository`.
4. Child presentasional: `kpi-card.ts`, `attendance-chart.ts`, `recent-activity.ts`,
   `team-composition.ts` — hanya `input()`, memakai PrimeNG + Tailwind.
5. Data dummy ada di `public/data/dashboard.json` (KPI karyawan, kehadiran, divisi).

## Data layer & mock paling sederhana

Tidak ada interceptor mock. Repository langsung membaca file JSON statis lewat `HttpClient`:

| Repository | File |
| --- | --- |
| `HttpDashboardRepository` | `public/data/dashboard.json` (satu GET) |
| `HttpEmployeeRepository` | `public/data/employees.json` |
| `HttpAttendanceRepository` | `public/data/attendance.json` |
| `HttpDocumentRepository` | `public/data/documents.json` |

Helper `jsonData(file)` di `core/json-data.ts` berisi ~30 baris: `load()` sekali dari file,
lalu `create()`/`remove()` mengubah salinan di memori (file tidak ditulis). Pagination employee
(filter + `slice`) juga dihitung lokal di repository, jadi ViewModel tidak berubah.

Cara menambah domain demo: taruh JSON di `public/data/`, lalu panggil
`jsonData<T>("/data/<nama>.json")` dari repository. Detail: [`backend.md`](backend.md).

## Environment & placeholder

`APP_ENV` dan `API_BASE_URL` didefinisikan di `core/config/env.ts` dan diisi otomatis dari
environment aktif. `fileReplacements` di `angular.json` memilih `environment.development.ts`
saat dev. Seluruh teks placeholder UI (pencarian, rentang tanggal, notifikasi, badge) ada di
`environment.texts` — tidak ada hardcoded string di template.

> Hanya simpan nilai **publik** di environment: semuanya ikut ter-bundle ke browser.

## UI library & theming

- `app.config.ts` memasang `providePrimeNG()` dengan preset **Aura**, `darkModeSelector: ".dark"`,
  dan urutan CSS layer `theme, base, primeng, components, utilities`.
- Komponen dipakai: `pButton`, `p-avatar`, `pInputText`, `p-selectbutton`, `p-datepicker`,
  `p-card`, `p-tag`, `p-table`; grafik tetap `canvas` + Chart.js.
- `src/styles.css` adalah entry tipis yang meng-import `tokens.css`, `base.css`, `shared.css`,
  dan `features/*.css`. Utility bersama (`page-shell`, `form-input`, `data-table`,
  `btn-action`, …) didefinisikan di `shared.css`.
- `index.html` memakai `<html class="dark">`. Navbar bersifat `fixed` (lihat
  `views/layout/app-layout.html`); konten diberi `pl-17`.

## Pemetaan SOLID

- **SRP** — satu file, satu alasan berubah (satu kartu, satu grafik, satu tabel).
- **OCP** — ganti backend = class repository baru + ganti `useClass` di route; ganti tampilan =
  edit utility Tailwind / komponen di `views/`.
- **LSP** — semua implementasi repository substitusi lewat token yang sama.
- **ISP** — View presentasional hanya menerima `input()` yang dipakai.
- **DIP** — ViewModel inject token; `app.config.ts` satu-satunya wiring global. `app.ts` hanya
  `RouterOutlet`.

## Aturan tambahan

1. `app.ts` dilarang import domain/layout — root hanya `RouterOutlet`.
2. Cross-domain hanya lewat public API jika diperlukan, bukan import file internal sewenang-wenang.
3. Setiap domain lazy-loaded via `loadChildren` + provider di level route, jadi state tidak bocor.
4. `models/`, `data/`, `viewmodels/` dilarang mengimpor komponen UI (`primeng/*`, `views/*`).
5. Tidak ada file CSS komponen; gunakan utility Tailwind atau `@utility` di `src/styles/shared.css`.
6. Semua nilai yang bisa diubah per environment masuk `environment.model.ts`, bukan hardcode.

## Menambah domain baru

1. `models/<domain>/` — entity + interface + `InjectionToken`.
2. `data/<domain>/` — DTO, mapper, `Http<Domain>Repository` (inject `API_BASE_URL`).
3. `viewmodels/<domain>.viewmodel.ts` — signal + computed + use case.
4. `views/<domain>/` — page container + form/list presentasional.
5. `routes/<domain>.routes.ts` — daftarkan `{ provide: TOKEN, useClass: Http<Domain>Repository }`.
6. `app.routes.ts` — tambah `loadChildren` sebagai child `AppLayout`.
7. `views/layout/app-layout.ts` — tambah entri `NavLink` di `links`.
8. `public/data/<domain>.json` + `jsonData("/data/<domain>.json")` di repository (untuk demo).
9. Perbarui `readme.md` / dokumen ini bila ada konvensi atau stack baru.

## Verifikasi

```bash
npm run build
npm test -- --watch=false
```

Keduanya wajib hijau. Build juga memeriksa budget bundle (~600 kB initial saat ini). Untuk link
HTTPS: jalankan `npm run start`, lalu `kiri share 4200` (butuh Kiri aktif).
