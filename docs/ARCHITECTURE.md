# Arsitektur — MVVM + SOLID

Dokumen ini adalah **sumber kebenaran arsitektur** project. Aturan kerja, konvensi commit,
Git Flow, review comment, dan Modern Web Guidance ada di [`agents.md`](../agents.md) —
dokumen ini tidak mengulangnya.

Kondisi sekarang: Angular 22, refactor menyeluruh selesai, `layout/` + `pages/` ada,
`.notes-tmp/` dikonsolidasikan ke `agents.md`, dan dashboard portofolio dibangun dengan
**Spartan NG + Tailwind v4 penuh**.

## Stack

| Bagian | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Angular **22.3.x** + TypeScript **6.0.x** | Signal, `computed()`, `input()`/`output()`, `OnPush` |
| UI library | **Spartan NG 1.11** (MIT) | Brain (npm) + helm disalin ke `src/app/ui/` |
| Styling | Tailwind **v4** full utility | Tanpa file `.css` komponen di dashboard |
| Ikon | Inline SVG di template | Tidak ada dependency ikon tambahan |
| Grafik | Chart.js 4 + `canvas` | Dibuat di `afterRenderEffect`, di-destroy saat component mati |
| Test | Vitest lewat `ng test` | `npm test -- --watch=false` |

## Peta direktori

```text
.
├── agents.md                  Aturan kerja & konvensi
├── angular.json               Budget build + styles entry point
├── components.json            Konfigurasi Spartan CLI
├── .coderabbit.yaml           Review config (path filter, ≤100 file/PR)
├── tsconfig.json              Alias @spartan-ng/helm/* -> ./src/app/ui/*
├── docs/ARCHITECTURE.md       Dokumen ini
└── src/
    ├── index.html             <html class="dark">
    ├── styles.css             Tailwind layers + preset Spartan + token tema
    └── app/
        ├── app.ts / app.html / app.css   ROOT VIEW — hanya router-outlet
        ├── app.config.ts                 Composition root: router, HTTP, interceptor, provideSpartanHlm
        ├── app.routes.ts                 AppLayout sebagai parent, page + feature sebagai children
        ├── ui/                           Komponen helm Spartan (disalin CLI, bisa diedit)
        │   ├── button/
        │   ├── badge/
        │   ├── input/
        │   ├── toggle-group/
        │   ├── table/
        │   ├── avatar/
        │   ├── card/
        │   └── utils/
        ├── layout/                       SHELL global — satu untuk seluruh aplikasi
        │   ├── app-layout.ts/html/css    Grid: rail (kolom 1) + main (kolom 2)
        │   ├── nav.ts                    Icon rail: hlmBtn + avatar + SVG
        │   ├── header.ts                 Presentasional, input title
        │   ├── footer.ts                 Presentasional, statis
        │   └── index.ts
        ├── pages/                        PAGE tingkat aplikasi (bukan milik feature)
        │   ├── dashboard/                Dashboard portofolio — MVVM penuh + Tailwind
        │   │   ├── models/               entity + kontrak repository
        │   │   ├── data/                 snapshot in-memory
        │   │   ├── viewmodels/           DashboardViewModel
        │   │   ├── views/                KpiCard, PortfolioActivity, RecentActivity, WalletMix
        │   │   ├── dashboard-page.ts/.html   Container + toolbar Tailwind
        │   │   └── index.ts              Public API dashboard
        │   ├── not-found/                Halaman 404
        │   └── index.ts
        ├── features/
        │   ├── attendance/               Absensi & rekap kehadiran
        │   ├── documents/                Arsip dokumen & status publikasi
        │   └── employee/                 Data karyawan & peran
        │       ├── models/               MODEL — entity + kontrak repository
        │       ├── data/                 MODEL — DTO, mapper, implementasi repository
        │       ├── viewmodels/           VIEWMODEL — state + use case
        │       ├── views/                VIEW — page + form + list milik feature
        │       ├── <feature>.routes.ts   Provider lokal + lazy component
        │       └── index.ts              Public API feature
        ├── core/                         Singleton lintas app
        │   ├── constants/                Konstanta global
        │   ├── enums/                    Enum lintas feature
        │   ├── guards/                   Route guard
        │   ├── helpers/                  Fungsi murni
        │   ├── interceptors/             HTTP interceptor
        │   ├── resolver/                 Route resolver
        │   ├── types/                    Tipe generik (satu sumber kebenaran)
        │   └── index.ts
        └── shared/                       UI dumb & reusable (tanpa state bisnis)
            ├── directives/
            ├── pipes/
            ├── widgets/
            └── index.ts
```

## Perbedaan `layout/`, `pages/`, dan `features/<name>/views/`

| Tempat                   | Ruang lingkup           | Contoh                                       | Siapa yang memilih kontennya                      |
| ------------------------ | ----------------------- | -------------------------------------------- | ------------------------------------------------- |
| `layout/`                | Aplikasi (satu shell)   | icon rail, header, footer, outlet            | `AppLayout` — peta navigasi didefinisikan di sini |
| `pages/`                 | Aplikasi, bukan feature | dashboard, not-found                         | `app.routes.ts`                                   |
| `features/<name>/views/` | Feature                 | employee-page, employee-form, employee-table | `<feature>.routes.ts`                             |

Semua page — baik dari `pages/` maupun `views/` feature — adalah `children` dari
`AppLayout`, sehingga mendapat shell yang sama tanpa duplikasi header/rail.

## Pemetaan MVVM

| Peran        | Folder                                        | Isi                                                       | Tidak boleh                                             |
| ------------ | --------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------- |
| Model        | `models/`                                     | Entity + interface repository + injection token           | Import Angular component, HTTP, atau layer atas         |
| Model (data) | `data/`                                       | DTO, mapper, implementasi repository                      | Dikenal oleh View / ViewModel sebagai class konkret     |
| ViewModel    | `viewmodels/`                                 | Signal state, `computed()`, use case                      | Tahu tentang DOM, template, atau komponen UI            |
| View         | `layout/`, `pages/`, `features/<name>/views/` | Shell, page aplikasi, page + presentational, komponen UI  | Fetch data langsung (container lewat ViewModel saja)    |

Arah dependensi selalu ke dalam abstraksi:

```text
views (Spartan + Tailwind)  ->  viewmodels  ->  models (abstraksi)
                                                  ^
                                                  |
                                                data (di-inject di route)
```

### Contoh alur nyata (employee)

1. `views/employee-page.ts` — `ngOnInit()` memanggil `viewModel.load()`.
2. `viewmodels/employee.viewmodel.ts` — inject `EMPLOYEE_REPOSITORY`, simpan hasil ke
   `signal`, turunkan `filteredEmployees` lewat `computed()`.
3. `employee.routes.ts` — memetakan token ke `InMemoryEmployeeRepository` di `providers`
   route (lifecycle mengikuti feature).
4. `data/employee.mapper.ts` — menerjemahkan `EmployeeDto` menjadi entity `Employee`.
5. `views/employee-table.ts` — menerima `[employees]` lewat `input()`, memancarkan
   `(select)`/`(remove)` lewat `output()`; tidak pernah inject ViewModel.

### Contoh alur nyata (dashboard)

1. `dashboard-page.ts` (container) — `ngOnInit()` memanggil `viewModel.load()`, lalu
   mengikat `period`, `kpis`, `activities`, `assets`, `chartData()` ke child View.
2. `dashboard.viewmodel.ts` — menyimpan snapshot dan turunan `chartData()`. Ganti
   `hlmToggleGroup` (Weekly/Monthly/Yearly) → `setPeriod()` → chart berubah tanpa edit View.
3. `app.routes.ts` — provider `DASHBOARD_REPOSITORY` → `InMemoryDashboardRepository` dan
   `DashboardViewModel` dipasang di route `dashboard`.
4. `views/kpi-card.ts`, `views/portfolio-activity.ts`, `views/recent-activity.ts`,
   `views/wallet-mix.ts` — presentasional, hanya `input()`, memakai komponen helm Spartan
   dan utility Tailwind.
5. Tema tidak pernah diimpor View; token ada di `styles.css`, kelas `dark` di `index.html`.

## UI library & theming

- `app.config.ts` memasang `provideSpartanHlm()` satu kali (konfigurasi CDK overlay) dan
  `provideHlmDateRangePickerConfig<Date>(...)` untuk format `MM/dd/yyyy` via Luxon.
- Komponen yang dipakai: `hlmBtn`, `hlmBadge`, `hlmInput`, `hlmToggleGroup`, `hlmTable`,
  `hlmAvatar`, `hlmCard`, `hlmDateRangePicker` + `hlmDateRangeInput`. Grafik tetap
  `canvas` + Chart.js.
- `@spartan-ng/brain` adalah dependency npm untuk perilaku aksesibel; komponen **helm**
  (styles Tailwind) disalin ke `src/app/ui/` dan menjadi milik project — bebas diedit.
- Tambah komponen baru: `ng g @spartan-ng/cli:ui <nama>` (lihat `components.json`).
- `styles.css` memuat `@layer theme, base, components, utilities`, tiga `@import` Tailwind,
  preset `@spartan-ng/brain/hlm-tailwind-preset.css`, dan token `:root` / `:root.dark`.
- `index.html` memakai `<html class="dark">` agar token gelap aktif.
- Alias `@spartan-ng/helm/*` → `./src/app/ui/*` didefinisikan di `tsconfig.json`
  (**tanpa** `baseUrl`, karena TypeScript 6 sudah deprecated).
- Semua tampilan dashboard memakai utility class Tailwind di template. Tidak ada
  `::ng-deep`, tidak ada file CSS komponen khusus dashboard.

## Pemetaan SOLID

- **SRP** — satu file, satu alasan berubah. Tiap View Spartan punya satu tanggung jawab
  (KPI, chart, tabel, wallet mix); helm di `ui/` juga satu komponen per folder.
- **OCP** — tambah backend baru = buat class baru yang `implements XRepository`, lalu ganti
  `useClass` di route. Ganti tampilan = edit salinan helm / utility Tailwind, bukan brain.
- **LSP** — semua implementasi repository substitusi lewat injection token yang sama.
- **ISP** — View presentasional menerima hanya `input()` yang dipakai; tidak menerima
  seluruh ViewModel.
- **DIP** — ViewModel inject token abstraksi; `app.config.ts` satu-satunya tempat wiring
  router, HTTP interceptor, dan konfigurasi Spartan. `app.ts` tidak pernah import fitur.

## Aturan tambahan

1. `app.ts` dilarang import fitur maupun layout — root hanya `RouterOutlet`.
2. Cross-feature hanya lewat `index.ts` (public API), bukan import file internal.
3. Setiap feature lazy-loaded via `loadChildren` + provider di level route, jadi state tidak
   bocor ke aplikasi. Dashboard memakai provider di route `dashboard` dengan pola yang sama.
4. `models/`, `data/`, dan `viewmodels/` dilarang mengimpor komponen UI (`@spartan-ng/*`,
   `src/app/ui/*`); UI library hanya di layer `views/`, `layout/`, dan page container.
5. Jangan edit `node_modules/@spartan-ng/brain`. Untuk mengubah tampilan, edit salinan helm
   di `src/app/ui/` atau utility class di template.
6. Entity `User` duplikat di `core/model/{interfaces,classes}` dihapus; tiap feature punya
   entity sendiri.
7. Typo lama `attedance/` dibetulkan menjadi `attendance/`.
8. `core/facade/CounterFacade` dihapus — ViewModel seharusnya milik feature, bukan global.
9. Tidak ada folder `pages/` di dalam feature; halaman feature ada di `views/`.
10. Semua catatan kerja berada di `agents.md`; `.notes-tmp/` sudah dihapus.

## Menambah feature baru

Salin pola `features/employee/`, lalu:

1. `models/<name>.entity.ts` — entity + input.
2. `models/<name>.repository.ts` — interface + token.
3. `data/` — DTO, mapper, implementasi repository.
4. `viewmodels/<name>.viewmodel.ts` — signal + computed + use case.
5. `views/` — page (container), form, list.
6. `<name>.routes.ts` — daftarkan provider + `loadComponent`.
7. `index.ts` — ekspor public API.
8. `app.routes.ts` — tambah `loadChildren` sebagai child `AppLayout`.
9. `layout/app-layout.ts` — tambah entri `NavLink` (label, path, icon) di `links`.
10. `docs/ARCHITECTURE.md` / `agents.md` — perbarui bila ada konvensi atau stack baru.

## Verifikasi

```bash
npm run build
npm test -- --watch=false
```

Keduanya harus hijau sebelum pekerjaan dianggap selesai. `npm run build` juga memeriksa
budget bundle (sekarang ~1.01 MB initial setelah date-picker). Lihat `agents.md` untuk konvensi commit, branch,
dan review.
