# agents.md — angular-clean-setup

Catatan agen untuk project ini. Disusun dari catatan global `agent-notes` yang sebelumnya
tersimpan sebagai `.notes-tmp/` (PDF 10 halaman + render PNG-nya), sudah dibersihkan dari
hasil OCR dan disesuaikan dengan stack Angular di repo ini. Versi ringkas juga tersinkron
di knowledge project.

## Perintah & gate

- `npm run start` — dev server di `http://localhost:4200/`.
- `npm run build` — production build; gate tipe utama.
- `npm test -- --watch=false` — Vitest, sekali jalan.
- UI: Angular 22 + **Spartan NG** (`@spartan-ng/brain` + komponen helm disalin ke
  `src/app/ui/`) dengan **Tailwind v4 full utility classes**. Tidak ada CSS komponen
  khusus untuk dashboard.
- Tema: preset `@spartan-ng/brain/hlm-tailwind-preset.css` + token `:root.dark` di
  `styles.css`, kelas `dark` di `<html>`. Alias `@spartan-ng/helm/*` → `./src/app/ui/*`.
- Chart.js tetap dipakai untuk grafik (canvas + `afterRenderEffect`).
- Komponen helm dibuat lewat `ng g @spartan-ng/cli:ui <nama>`; jangan modifikasi
  `node_modules/@spartan-ng/brain`, edit salinan helm di `src/app/ui/`.
- Sebelum selesai: build **dan** test harus hijau.

## Arsitektur (MVVM + SOLID)

Baca `docs/ARCHITECTURE.md` untuk detail lengkap. Ringkasannya:

```text
src/app/
├── app.ts / app.html / app.css   ROOT — router-outlet saja
├── app.config.ts                 composition root (router + HTTP + interceptor)
├── app.routes.ts                 AppLayout sebagai parent, page + feature sebagai children
├── layout/                       shell global (header, nav, footer, outlet)
├── pages/                        page tingkat aplikasi (dashboard, not-found)
├── features/<feature>/
│   ├── models/                   entity + kontrak repository
│   ├── data/                     DTO, mapper, implementasi repository
│   ├── viewmodels/               signal state + use case
│   ├── views/                    page + form + list milik feature
│   ├── <feature>.routes.ts       provider lokal + lazy component
│   └── index.ts                  public API feature
├── core/                         singleton lintas app (constants, guards, interceptors, types)
└── shared/                       UI dumb reusable, satu file satu tanggung jawab
```

Aturan keras:

- `app.ts` dilarang import fitur/layout — root hanya `RouterOutlet`.
- `domain`/`models` tidak pernah import `data`, `viewmodels`, atau `views`.
- ViewModel bergantung pada abstraction (`InjectionToken`), bukan class konkret.
- Ganti implementasi repository cukup di `providers` route (OCP), tanpa `if/else`.
- Cross-feature hanya lewat `index.ts`, bukan import file internal.
- Satu file, satu alasan berubah (SRP). View presentational hanya `input()`/`output()`.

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
- **Tooling:** TypeScript strict, Prettier, audit dependency (`npm audit`).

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
