import { Injectable, computed, inject, signal } from "@angular/core"

import { errorMessage } from "@core/errors/app.error"
import { CreateEmployeeInput, Employee } from "@models/employees/employee.entity"
import { EMPLOYEE_REPOSITORY } from "@models/employees/employee.repository"

/** ViewModel dengan pagination server-side (contoh untuk backend yang paginate). */
@Injectable()
export class EmployeeViewModel {
    private readonly repository = inject(EMPLOYEE_REPOSITORY)
    private readonly pageSize = 2

    private readonly _employees = signal<readonly Employee[]>([])
    private readonly _loading = signal(false)
    private readonly _error = signal<string | null>(null)
    private readonly _query = signal("")
    private readonly _page = signal(1)
    private readonly _total = signal(0)

    readonly employees = this._employees.asReadonly()
    readonly loading = this._loading.asReadonly()
    readonly error = this._error.asReadonly()
    readonly query = this._query.asReadonly()
    readonly page = this._page.asReadonly()
    readonly total = this._total.asReadonly()
    readonly totalPages = computed(() => Math.max(1, Math.ceil(this._total() / this.pageSize)))

    load(): void {
        this._loading.set(true)
        this._error.set(null)
        this.repository
            .listPaged({ page: this._page(), pageSize: this.pageSize, query: this._query() })
            .subscribe({
                next: (result) => {
                    this._employees.set(result.items)
                    this._total.set(result.total)
                    this._loading.set(false)
                },
                error: (err: unknown) => {
                    this._error.set(errorMessage(err, "Gagal memuat data karyawan."))
                    this._loading.set(false)
                },
            })
    }

    create(input: CreateEmployeeInput): void {
        this.repository.create(input).subscribe({
            next: () => {
                this._error.set(null)
                this.load()
            },
            error: (err: unknown) => this._error.set(errorMessage(err, "Gagal menambah karyawan.")),
        })
    }

    remove(id: string): void {
        this.repository.remove(id).subscribe({
            next: () => this.load(),
            error: (err: unknown) =>
                this._error.set(errorMessage(err, "Gagal menghapus karyawan.")),
        })
    }

    setQuery(value: string): void {
        this._query.set(value)
        this._page.set(1)
        this.load()
    }

    setPage(page: number): void {
        const next = Math.min(Math.max(1, page), this.totalPages())
        if (next === this._page()) return
        this._page.set(next)
        this.load()
    }
}
