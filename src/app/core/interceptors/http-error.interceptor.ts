import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http"
import { catchError, throwError } from "rxjs"

import { AppError } from "../errors/app.error"

function messageFor(status: number): string {
    if (status === 0) return "Tidak dapat terhubung ke server."
    if (status === 400) return "Permintaan tidak valid."
    if (status === 401) return "Sesi berakhir. Silakan masuk kembali."
    if (status === 403) return "Anda tidak memiliki akses."
    if (status === 404) return "Data tidak ditemukan."
    if (status === 409) return "Data sudah ada."
    if (status === 422) return "Data tidak valid."
    if (status >= 500) return "Server sedang bermasalah. Coba lagi nanti."
    return "Terjadi kesalahan. Coba lagi."
}

/** Satu tempat menerjemahkan HttpErrorResponse → AppError berisi pesan user. */
export const httpErrorInterceptor: HttpInterceptorFn = (req, next) =>
    next(req).pipe(
        catchError((error: unknown) => {
            if (error instanceof AppError) return throwError(() => error)
            // Request internal mock ke /data/*.json bukan error API pengguna.
            if (error instanceof HttpErrorResponse && !req.url.startsWith("/data/")) {
                return throwError(() => new AppError(error.status, messageFor(error.status)))
            }
            return throwError(() => error)
        }),
    )
