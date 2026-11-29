# Angular Clean Setup — HR Dashboard Starter

[![Release](https://img.shields.io/github/v/release/nuhptr/angular-clean-setup?style=flat-square)](https://github.com/nuhptr/angular-clean-setup/releases)

An opinionated Angular starter for internal HR tools. It combines **Angular 22**, an **MVVM + SOLID** structure, **PrimeNG 21** components styled with **Tailwind CSS v4**, and a working HR dashboard — attendance, employees and documents — not just a CLI scaffold.

**HR dashboard — overview**

![HR dashboard overview](public/images/dashboard-preview.jpg)

**Attendance chart, employee activity and team composition**

![HR dashboard detail](public/images/dashboard-activity.jpg)

## Highlights

- **MVVM boundaries** — views only render; view models own signal state and use cases; repositories sit behind injection tokens.
- **Feature isolation** — every feature is lazy-loaded with route-level providers, so state never leaks between routes.
- **PrimeNG 21 components** — table, tag, card, select button and date picker, with shared styles in `src/styles/`.
- **Tailwind v4 utilities** — no component CSS files; tokens and `@utility` helpers live in `src/styles/*.css`, with zero non-canonical class warnings.
- **HR domain data** — dummy payloads in `public/data/` (`employees`, `attendance`, `documents`, `dashboard`) served through a mock HTTP API.
- **Chart.js** — attendance canvas chart rendered in `afterRenderEffect` and destroyed with its component.

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Angular 22.3 + TypeScript 6.0 (signals, `input()`/`output()`, `OnPush`) |
| UI | PrimeNG 21 with Aura preset |
| Styling | Tailwind CSS v4 + `tailwindcss-primeui`, dark mode by default |
| Charts | Chart.js 4 |
| Data | `HttpClient` reads dummy JSON from `public/data/` via tiny `jsonData()` helper |
| Tests | Vitest through `ng test` |
| Package manager | Bun 1.4 (`bun.lock`), npm scripts still work |

## Getting started

### Prerequisites

Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`. Bun 1.4 is optional (`bun.lock` is committed).

```bash
bun install     # or: npm install
npm run start
```

Open <http://localhost:4200/>. Routes: `/dashboard`, `/employees`, `/attendance`, `/documents`.

### Commands

| Command | Purpose |
| --- | --- |
| `npm run start` | Development server on `http://localhost:4200/` |
| `npm run build` | Production build into `dist/`; also checks bundle budgets |
| `npm test -- --watch=false` | Run the Vitest suite once |

Both `npm run build` and `npm test -- --watch=false` must pass before a change is considered done.

### Configuration

`API_BASE_URL` is an `InjectionToken` in `src/app/core/config/env.ts`, sourced from
`src/environments/environment.ts` (dev replaces it with `environment.development.ts` via
`angular.json`). Only put **public** values there — everything is bundled into browser JavaScript.

### Run with Kiri

[Kiri](https://runkiri.com/) can share a **local port** over public HTTPS — no container or image
is needed, so there are no Docker image vulnerabilities to worry about.

```bash
# Kiri installed and started (GUI or brew install --cask libracoder/kiri/kiri)
npm run start          # http://localhost:4200
kiri share 4200        # public HTTPS link on *.runkiri.cloud
```

Reserve a stable name with `kiri share reserve <name>`, then use `kiri share 4200 <name>`.
For a local HTTPS name, Kiri also answers `<name>.kiri.localhost`. Production can be deployed as
any static host (`dist/angular-clean-setup/browser`) with SPA fallback. Full steps:
[`docs/setup-kiri.md`](docs/setup-kiri.md).

## Architecture

### 1. One shell, many lazy routes

`app.ts` is deliberately tiny — it contains only a `RouterOutlet`. `AppLayout` owns the global shell (icon rail, header, footer), and every page is a child route, so the shell is never duplicated.

```mermaid
flowchart TD
    Root["app.ts — RouterOutlet only"]
    Layout["AppLayout — rail + header + footer + outlet"]
    Root --> Layout
    Layout --> Dash["/dashboard · pages/dashboard"]
    Layout --> Emp["/employees · features/employee"]
    Layout --> Att["/attendance · features/attendance"]
    Layout --> Doc["/documents · features/documents"]
```

`layout/` is application-wide, `pages/` holds app-level screens that are not features (dashboard, 404), and `features/<name>/views/` holds pages that belong to a feature.

### 2. MVVM dependency flow

Dependencies always point inward, toward abstractions:

```mermaid
flowchart LR
    View["View — template + Spartan helm + Tailwind"]
    VM["ViewModel — signals, computed, use cases"]
    Token["Repository interface + InjectionToken · models/"]
    Impl["Repository implementation · data/ + DTO + mapper"]
    Entity["Domain entity"]

    View -->|input / output only| VM
    VM -->|depends on abstraction| Token
    Token -.->|route providers| Impl
    Impl --> Entity
    Entity --> VM
```

- **Model** (`models/`) owns entities and repository contracts. It never imports Angular components, HTTP, or upper layers.
- **Data** (`data/`) implements those contracts with `HttpClient`, DTOs, and mappers. Dummy JSON lives in `public/data/` and is read directly by repositories; CRUD is simulated locally. No mock interceptor.
- **ViewModel** (`viewmodels/`) injects the token, stores state in signals, and derives values with `computed()`. It knows nothing about the DOM.
- **View** (`layout/`, `pages/`, `features/<name>/views/`) renders with `input()`/`output()`. Only container pages call the view model.

Swapping the backend means replacing the `jsonData()` calls with real `HttpClient` endpoints, setting `API_BASE_URL`, and choosing a proxy or CORS — view models and views stay untouched. See [`docs/BACKEND.md`](docs/BACKEND.md).

### 3. Runtime flow — employee list

1. The user opens `/employees`; `loadChildren` resolves `employee.routes.ts`, which provides `EMPLOYEE_REPOSITORY`.
2. `views/employee-page.ts` calls `viewModel.load()` in `ngOnInit()`.
3. `EmployeeViewModel` injects the token and calls `getAll()` on the registered implementation.
4. `data/employee.mapper.ts` turns `EmployeeDto` values into `Employee` entities.
5. The view model publishes them through signals; `filteredEmployees` is a `computed()` derivative.
6. `views/employee-table.ts` receives `[employees]` via `input()` and emits `(select)`/`(remove)` via `output()` — it never injects the view model.

The dashboard follows the same pattern: `dashboard-page.ts` binds `period`, `kpis`, `activities`, `units`, and `chartData()` to presentational views (`kpi-card`, `attendance-chart`, `recent-activity`, `team-composition`).

### 4. Theming

`src/styles.css` loads `tokens.css`, `base.css`, `shared.css` and per-feature styles. Tailwind v4 provides utilities, `tailwindcss-primeui` aligns PrimeNG, and `index.html` sets `<html class="dark">`. Shared `@utility` helpers live in `src/styles/shared.css`; there are no component CSS files.

## Project structure

```text
src/app/
├── app.ts / app.html          ROOT — RouterOutlet only
├── app.config.ts              composition root: router, HttpClient, PrimeNG
├── app.routes.ts              AppLayout parent + lazy route children
├── core/                      tokens, errors, json-data helper, shared types
├── models/                    entities + repository contracts per domain
├── data/                      DTO, mapper and HTTP repository per domain
├── viewmodels/                signal state + use cases
├── views/                     pages and presentational components (incl. layout/)
├── routes/                    lazy route definitions with route providers
├── shared/                    dumb reusable pipes
└── ui/                        local UI component copies
```

## Further reading

- [`agents.md`](agents.md) — working rules, Conventional Commits, simplified Git Flow, review style.
- [`docs/architecture.md`](docs/architecture.md) — the full architecture source of truth.
- [`docs/backend.md`](docs/backend.md) — API configuration, CORS/proxy modes, centralized errors, and server-side pagination.
