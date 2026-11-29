import { HttpClient } from "@angular/common/http"
import { inject } from "@angular/core"
import { map, Observable, of } from "rxjs"

interface Identified {
    id: string
}

/** Sumber data demo paling sederhana: baca JSON statis, simpan salinan di memori. */
export interface JsonData<T extends Identified> {
    list(): Observable<readonly T[]>
    create(data: Omit<T, "id">, prefix: string): Observable<T>
    remove(id: string): Observable<void>
}

/**
 * Tanpa interceptor, tanpa endpoint /api — repository tinggal baca file dari public/data/.
 * POST/DELETE hanya mengubah salinan di memori (file JSON tidak ditulis).
 */
export function jsonData<T extends Identified>(file: string): JsonData<T> {
    const http = inject(HttpClient)
    let rows: T[] | null = null

    const load = (): Observable<readonly T[]> =>
        rows ? of(rows) : http.get<readonly T[]>(file).pipe(map((data) => (rows = [...data])))

    const nextId = (current: readonly T[], prefix: string): string => {
        const highest = current.reduce((max, row) => {
            const suffix = Number(row.id.split("-").pop())
            return Number.isFinite(suffix) ? Math.max(max, suffix) : max
        }, 0)
        return `${prefix}-${highest + 1}`
    }

    return {
        list: load,
        create(data, prefix) {
            return load().pipe(
                map((current) => {
                    const record = { ...data, id: nextId(current, prefix) } as T
                    rows = [...current, record]
                    return record
                }),
            )
        },
        remove(id) {
            return load().pipe(
                map((current) => {
                    rows = current.filter((row) => row.id !== id)
                    return undefined
                }),
            )
        },
    }
}
