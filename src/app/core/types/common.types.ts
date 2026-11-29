/**
 * Tipe generik lintas feature.
 *
 * Versi duplikat yang dulu tersebar di model/interfaces dan model/types
 * disatukan di sini supaya hanya ada satu sumber kebenaran (DRY).
 */
export type Nullable<T> = T | null
export type LoadingState = "idle" | "loading" | "success" | "error"
export type SortOrder = "asc" | "desc"
export type EntityId = string | number

export interface PaginationParams {
    page: number
    pageSize: number
    sortBy?: string
    sortOrder?: SortOrder
}

export interface PaginatedResult<T> {
    items: T[]
    total: number
    page: number
    pageSize: number
    totalPages: number
}

export interface ApiResponse<T> {
    data: T
    message?: string
    success: boolean
}
