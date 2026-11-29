import { InjectionToken } from "@angular/core"
import { environment } from "@env/environment"
import type { Environment } from "@env/environment.model"

/** Seluruh konfigurasi publik aplikasi, diambil dari environment aktif. */
export const APP_ENV = new InjectionToken<Environment>("APP_ENV", {
    providedIn: "root",
    factory: () => environment,
})

/**
 * Base URL API — disiapkan untuk backend nyata.
 * Saat ini repository mock membaca file statis dari public/data/, jadi token ini belum dipakai.
 */
export const API_BASE_URL = new InjectionToken<string>("API_BASE_URL", {
    providedIn: "root",
    factory: () => environment.apiBaseUrl,
})
