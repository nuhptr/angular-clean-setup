# agents.md — angular-clean-setup

Catatan agen untuk project ini. Disusun dari catatan global `agent-notes` yang sebelumnya
tersimpan sebagai `.notes-tmp/` (PDF 10 halaman + render PNG-nya), sudah dibersihkan dari
hasil OCR dan disesuaikan dengan stack Angular di repo ini. Versi ringkas juga tersinkron
di knowledge project.

## Perintah & gate

- `npm run start` — dev server di `http://localhost:4200/`.
- `npm run build` — production build; gate tipe utama.
- `npm test -- --watch=false` — Vitest, sekali jalan.
- UI: Angular 22 + **PrimeNG v21** (`primeng` + `@primeuix/themes` preset Aura) dengan
  **Tailwind v4** (`tailwindcss-primeui`). CSS diorganisir di `src/styles/` (`tokens.css`,
  `base.css`, `shared.css`, dan `features/*.css` per domain) dengan `src/styles.css`
  sebagai entry point.
- Tema: `providePrimeNG({ theme: { preset: Aura, options: { darkModeSelector: '.dark', cssLayer: { name: 'primeng', order: 'theme, base, primeng, components, utilities' } } } })`
  di `app.config.ts`, token `:root` / `:root.dark` di `src/styles/tokens.css`, kelas `dark` di `<html>`.
- Chart.js tetap dipakai untuk grafik (canvas + `afterRenderEffect`).
- Import komponen PrimeNG secara standalone per-modul (`primeng/button`, `primeng/table`,
  `primeng/datepicker`, `primeng/tag`, dll.) hanya di layer `views/` dan `layout/`.
- Env: memakai mekanisme bawaan Angular (`src/environments/environment.ts` &
  `environment.development.ts` via `fileReplacements` di `angular.json`), lalu otomatis
  tersedia melalui `API_BASE_URL` (`providedIn: 'root'`) di `src/app/core/config/env.ts`.
- Sebelum selesai: build **dan** test harus hijau.

## Arsitektur (MVVM Layer-First + SOLID)

Baca `docs/architecture.md` untuk detail lengkap. Ringkasannya:

```text
src/app/
├── app.ts / app.html             ROOT — router-outlet saja
├── app.config.ts                 composition root (router + HTTP + interceptor + providePrimeNG)
├── app.routes.ts                 AppLayout sebagai parent, semua route domain lazy-loaded
├── routes/                       wiring DI + lazy route per domain (*.routes.ts)
├── models/<domain>/              entity + kontrak repository + InjectionToken
├── data/<domain>/                DTO, mapper, implementasi HTTP repository
├── viewmodels/                   signal state + computed + use case (*.viewmodel.ts)
├── views/                        page container + presentasional + layout/ + not-found/
├── core/                         singleton lintas app (config/env, constants, errors, interceptors, types)
└── shared/                       utilitas UI dumb reusable (pipes)
```

Path alias (`tsconfig.json`, tanpa `baseUrl`): `@core/*`, `@data/*`, `@env/*`, `@models/*`,
`@routes/*`, `@shared/*`, `@viewmodels/*`, `@views/*`. Tidak memakai barrel `index.ts`.

Aturan keras:

- `app.ts` dilarang import fitur/layout — root hanya `RouterOutlet`.
- `models/` tidak pernah import `data/`, `viewmodels/`, atau `views/`.
- `viewmodels/` bergantung pada abstraksi (`InjectionToken` di `models/`), bukan class konkret di `data/`.
- Ganti implementasi repository cukup di `providers` file `routes/*.routes.ts` (OCP), tanpa `if/else`.
- Import komponen PrimeNG hanya di layer `views/`.
- Satu file, satu alasan berubah (SRP). View presentasional hanya `input()`/`output()`.

## Penamaan & struktur folder

- Folder/file `kebab-case`, diurutkan A–Z, **tanpa prefiks angka** (`01-`, `1.`, `1-`).
- Jangan pakai nama penulis/akun sumber; sebut sebagai "referensi kursus".
- Jangan mengarang path, API, dependency, atau hasil build — verifikasi terhadap file
  dan output perintah nyata.

## Modern Web Guidance

- **Komponen & komposisi:** UI dari komponen kecil; ekstrak jika pola muncul ≥ 2 kali.
- **HTML semantik:** pakai `<main>`, `<section>`, `<article>`, `<header>`, `<nav>`,
  `<button>` sesuai makna, bukan `<div>` generik.
- **Responsif by default:** mobile-first, Grid/Flexbox, satuan fluid `rem`/`clamp`.
- **Aksesibilitas:** kontras cukup, navigasi keyboard, ARIA hanya jika elemen native
  tidak cukup, focus state yang jelas, `prefers-reduced-motion`.
- **Performa:** lazy-load chunk berat, optimasi gambar, hindari re-render. Di Angular:
  `signal`/`computed` + `ChangeDetectionStrategy.OnPush`, **bukan** `useMemo`/`useCallback`.
- **Error handling:** tampilkan pesan bermakna, log error, degradasi graceful.
- **Tooling:** TypeScript strict, Prettier, audit dependency (`bun audit`).

## Conventional Commits v1.0.0

Format: `<type>[optional scope]: <description>`

Tipe: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`,
`revert`.

- Subject pendek, imperatif, lowercase, tanpa titik di akhir.
- Breaking change: `!` setelah type/scope (mis. `feat!: ...`) dan/atau footer
  `BREAKING CHANGE: ...`.
- Trailer wajib untuk commit berbantuan AI, dipisah satu baris kosong:

  ```text
  Co-authored-by: Gemini <gemini@google.com>
  ```

## Git Flow (simplified, tanpa branch `develop`)

- Satu branch panjang: `main`, selalu bersih dan siap rilis.
- Branch pendek dari `main`, lowercase kebab-case:
  - `feature/<name>` — fitur baru (mis. `feature/core-functions`)
  - `hotfix/<name>` — bug mendesak; `fix/<name>` untuk bug biasa
  - `docs/<name>`, `chore/<name>` — dokumentasi/konfigurasi/maintenance
  - `release/<version>` — persiapan rilis opsional (mis. `release/v1.0.0`)
- Selesaikan lewat PR `<branch>` → `main`. **Tunggu konfirmasi eksplisit** sebelum merge.
- Jaga PR **≤ 100 file** agar CodeRabbit (free tier) tetap bisa review. Pisahkan PR besar;
  `.coderabbit.yaml` sudah mengecualikan `src/app/ui/**` dan lockfile dari review.
- Jangan hapus branch yang sudah di-merge (lokal maupun remote) kecuali diminta.
- Tag milestone/hotfix di `main` dengan SemVer `vMAJOR.MINOR.PATCH`; publish GitHub
  Release hanya jika diminta.
- `git push` **hanya jika user eksplisit meminta**.

## Review comment profesional

- Beri label severity: `[Blocker]`, `[Suggestion]`, `[Nit]`.
- Sebut file + nomor baris, jelaskan alasannya (correctness, type safety, edge case,
  maintainability, performa), dan sertakan perbaikan konkret.
- Akui implementasi yang sudah bersih; nada tetap konstruktif dan saling menghormati.
