/** Error aplikasi yang sudah diterjemahkan ke pesan user oleh interceptor. */
export class AppError extends Error {
    constructor(
        readonly status: number,
        message: string,
    ) {
        super(message)
        this.name = "AppError"
    }
}

/** Pesan dari interceptor, atau fallback kalau error bukan AppError. */
export function errorMessage(error: unknown, fallback: string): string {
    return error instanceof AppError ? error.message : fallback
}
