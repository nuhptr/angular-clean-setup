/** Kontrak pagination server-side: dipakai repository & ViewModel. */
export interface PageRequest {
    readonly page: number
    readonly pageSize: number
    readonly query?: string
}

export interface Paged<T> {
    readonly items: readonly T[]
    readonly total: number
    readonly page: number
    readonly pageSize: number
}
