# Backend & API

Panduan menyambungkan boilerplate ini ke backend nyata.

## 1. Environment & token

Sumber konfigurasi adalah file environment bawaan Angular — **tanpa script generate**:

```text
src/environments/environment.ts              (produksi)
src/environments/environment.development.ts  (dev, dipilih via fileReplacements di angular.json)
        │
        ▼  diimpor core/config/env.ts
token APP_ENV + API_BASE_URL (providedIn: 'root')
        │
        ▼  inject()
repository · ViewModel · komponen (placeholder UI)
```

| File | Peran |
| --- | --- |
| `environment.model.ts` | Kontrak `Environment` (semua nilai **publik**) |
| `environment.ts` | Nilai produksi |
| `environment.development.ts` | Nilai development |
| `core/config/env.ts` | `APP_ENV` (seluruh config) + `API_BASE_URL` (dipakai repository) |

Isi penting: `apiBaseUrl`, `appName`, `appFooter`, `features.analytics`, `texts.*`, `publicKeys.*`.

```ts
// core/config/env.ts
export const APP_ENV = new InjectionToken<Environment>("APP_ENV", {
    providedIn: "root",
    factory: () => environment,
})

export const API_BASE_URL = new InjectionToken<string>("API_BASE_URL", {
    providedIn: "root",
    factory: () => environment.apiBaseUrl,
})
```

**Aturan penting:**
- Jangan taruh secret di environment (token, password, API key) — semua nilai ikut ter-bundle
  ke JavaScript browser.
- Placeholder UI (pencarian, rentang tanggal, notifikasi) diambil dari `environment.texts`.
- Repository dilarang hardcode URL — selalu inject `API_BASE_URL` ketika memakai backend nyata.

### Troubleshooting

| Gejala | Penyebab | Perbaikan |
| --- | --- | --- |
| Header/placeholder tidak berubah | Salah environment aktif | Cek mode build (`development` vs `production`) |
| Data tidak tampil saat mock | File JSON salah path | Cek `public/data/*.json` |
| CORS error | Backend belum mengizinkan origin | Lihat bagian 3 |
| Nilai environment lama | Dev server cache | Restart `npm run start` |

## 2. Mode mock — default, tanpa backend

Repository langsung membaca file JSON statis lewat helper `jsonData("/data/<nama>.json")` di
`core/json-data.ts`, atau satu `HttpClient.get()` untuk dashboard. Tidak ada interceptor dan
tidak ada endpoint `/api`. File dibaca sekali lalu disalin ke memori; `create`/`remove` mengubah
salinan itu tanpa menulis file. Pagination employee dihitung lokal di repository.

Cara menambah domain demo: taruh JSON di `public/data/`, lalu panggil helper `jsonData()`.

## 3. Pindah ke URL backend asli

### 3.1 Set base URL di environment

```ts
// src/environments/environment.development.ts (dev — pakai proxy, lihat 3.3)
apiBaseUrl: "/api",

// src/environments/environment.ts (production — URL absolut)
apiBaseUrl: "https://api.example.com/v1",
```

### 3.2 Konversi repository

Ganti helper `jsonData()` dengan `HttpClient` + `API_BASE_URL`. Mapping DTO → entity tetap
memakai file `*.mapper.ts`, jadi ViewModel dan View tidak berubah.

**Dashboard** — satu GET:

```ts
// SEBELUM (mock)
return this.http.get<DashboardSnapshot>("/data/dashboard.json")

// SESUDAH (backend nyata)
private readonly http = inject(HttpClient)
private readonly base = inject(API_BASE_URL)

getSnapshot(): Observable<DashboardSnapshot> {
  return this.http.get<DashboardSnapshot>(`${this.base}/dashboard`)
}
```

**Employee** — pagination + CRUD:

```ts
@Injectable()
export class HttpEmployeeRepository implements EmployeeRepository {
  private readonly http = inject(HttpClient)
  private readonly base = inject(API_BASE_URL)

  listPaged(params: PageRequest): Observable<Paged<Employee>> {
    return this.http
      .get<Paged<EmployeeDto>>(`${this.base}/employees`, {
        params: {
          page: String(params.page),
          pageSize: String(params.pageSize),
          query: params.query ?? "",
        },
      })
      .pipe(map((result) => ({ ...result, items: result.items.map(toEmployee) })))
  }

  create(input: CreateEmployeeInput): Observable<Employee> {
    return this.http.post<EmployeeDto>(`${this.base}/employees`, input).pipe(map(toEmployee))
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/employees/${id}`)
  }
}
```

**Attendance & documents** — pola sama tanpa pagination:

```ts
list(): Observable<readonly AttendanceRecord[]> {
  return this.http
    .get<readonly AttendanceDto[]>(`${this.base}/attendance`)
    .pipe(map((rows) => rows.map(toAttendance)))
}
```

### 3.3 Kontrak endpoint yang diharapkan

| Endpoint | Response | Repository |
| --- | --- | --- |
| `GET {base}/dashboard` | `DashboardSnapshot` | `HttpDashboardRepository` |
| `GET {base}/employees?page&pageSize&query` | `Paged<EmployeeDto>` | `HttpEmployeeRepository` |
| `POST {base}/employees` | `EmployeeDto` | `HttpEmployeeRepository` |
| `DELETE {base}/employees/:id` | `void` | `HttpEmployeeRepository` |
| `GET/POST {base}/attendance`, `DELETE {base}/attendance/:id` | `AttendanceDto[]` / `AttendanceDto` | `HttpAttendanceRepository` |
| `GET/POST {base}/documents`, `DELETE {base}/documents/:id` | `DocumentDto[]` / `DocumentDto` | `HttpDocumentRepository` |

Kalau backend membungkus response, misalnya `{ data: [...] }` atau `{ data: { items, total } }`,
buka wrapper-nya di repository **sebelum** mapper:

```ts
this.http.get<{ data: readonly EmployeeDto[] }>(`${this.base}/employees`).pipe(
  map((res) => res.data.map(toEmployee)),
)
```

### 3.4 Proxy dev server (opsional, menghindari CORS saat development)

1. Biarkan `apiBaseUrl: "/api"` di `environment.development.ts`.
2. Buat `proxy.conf.json` di root (tidak di-commit di repo ini):

   ```json
   {
     "/api": {
       "target": "http://localhost:3000",
       "secure": false,
       "changeOrigin": true
     }
   }
   ```

3. Daftarkan di `angular.json` → `serve.options.proxyConfig = "proxy.conf.json"`.
4. Jalankan backend, lalu `npm run start`.

Dev server meneruskan `/api/*` ke target, jadi browser melihat same-origin. Untuk produksi
tetap diperlukan reverse proxy atau backend di origin yang sama.

### 3.5 CORS (jika tanpa proxy)

Backend wajib mengizinkan origin frontend:

```http
Access-Control-Allow-Origin: http://localhost:4200
Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

Tangani preflight `OPTIONS`. Untuk produksi ganti origin ke domain frontend. Jika pakai cookie,
jangan gunakan `*` dan tambahkan `Access-Control-Allow-Credentials: true`.

## 4. Error handling terpusat

`httpErrorInterceptor` dipasang di `withInterceptors(...)` dan menerjemahkan `HttpErrorResponse`
menjadi `AppError` berisi pesan user:

| Status | Pesan |
| --- | --- |
| `0` | Tidak dapat terhubung ke server. |
| `400` / `422` | Permintaan / data tidak valid. |
| `401` | Sesi berakhir. Silakan masuk kembali. |
| `403` | Anda tidak memiliki akses. |
| `404` | Data tidak ditemukan. |
| `409` | Data sudah ada. |
| `>= 500` | Server sedang bermasalah. Coba lagi nanti. |

ViewModel memanggil `errorMessage(err, fallback)` dari `core/errors/app.error.ts`. Ubah pemetaan
di `messageFor()` bila perlu — ViewModel tidak disentuh.

## 5. Backend yang paginate

Kontrak di `core/types/paged.ts`:

```ts
interface PageRequest {
    readonly page: number
    readonly pageSize: number
    readonly query?: string
}

interface Paged<T> {
    readonly items: readonly T[]
    readonly total: number
    readonly page: number
    readonly pageSize: number
}
```

Referensi implementasi ada di domain **employees**: repository mengirim query params, mapper
mengubah `items`, dan `EmployeeViewModel` menyimpan `page`/`total`/`totalPages`. Saat mock,
filter + `slice` dihitung lokal di repository (lihat bagian 2).

Endpoint tanpa `page`/`pageSize` tetap mengembalikan array biasa, jadi attendance dan documents
tidak perlu berubah. Untuk mengadopsi: tambah `listPaged` ke interface + repository, ganti
`load()` di ViewModel, lalu tambah kontrol di view.

## 6. Checklist pindah ke backend nyata

1. Set `apiBaseUrl` di environment yang dipakai (bagian 3.1).
2. Ganti `jsonData()`/GET JSON di keempat repository dengan contoh bagian 3.2.
3. Samakan `data/<domain>/*.dto.ts` dengan response backend; buka wrapper bila perlu.
4. Pilih proxy (3.4) atau aktifkan CORS (3.5).
5. Tambah auth interceptor bila diperlukan; pesan error sudah terpusat di bagian 4.
6. Hapus `public/data/*.json` dan helper `jsonData()` bila tidak dipakai lagi.
7. `npm run build` + `npm test -- --watch=false`, lalu smoke test keempat route.
