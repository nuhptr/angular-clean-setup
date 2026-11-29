import { Injectable, computed, inject, signal } from "@angular/core"

import { CreateEmployeeInput, Employee } from "../models/employee.entity"
import { EMPLOYEE_REPOSITORY } from "../models/employee.repository"

/** ViewModel: state + turunan state + use case untuk View employee. */
@Injectable()
export class EmployeeViewModel {
    private readonly repository = inject(EMPLOYEE_REPOSITORY)

    private readonly _employees = signal<readonly Employee[]>([])
    private readonly _loading = signal(false)
    private readonly _error = signal<string | null>(null)
    private readonly _query = signal("")

    readonly employees = this._employees.asReadonly()
    readonly loading = this._loading.asReadonly()
    readonly error = this._error.asReadonly()
    readonly query = this._query.asReadonly()

    readonly filteredEmployees = computed(() => {
        const term = this._query().trim().toLowerCase()
        if (!term) return this._employees()
        return this._employees().filter(
            (employee) =>
                employee.name.toLowerCase().includes(term) ||
                employee.email.toLowerCase().includes(term),
        )
    })

    readonly total = computed(() => this._employees().length)
    readonly activeCount = computed(
        () => this._employees().filter((employee) => employee.status === "active").length,
    )
    readonly isEmpty = computed(() => !this.loading() && this.filteredEmployees().length === 0)

    load(): void {
        this._loading.set(true)
        this._error.set(null)
        this.repository.list().subscribe({
            next: (employees) => {
                this._employees.set(employees)
                this._loading.set(false)
            },
            error: () => {
                this._error.set("Gagal memuat data karyawan.")
                this._loading.set(false)
            },
        })
    }

    create(input: CreateEmployeeInput): void {
        this.repository.create(input).subscribe({
            next: (employee) => {
                this._employees.update((employees) => [...employees, employee])
                this._error.set(null)
            },
            error: () => this._error.set("Gagal menambah karyawan."),
        })
    }

    remove(id: string): void {
        this.repository.remove(id).subscribe({
            next: () =>
                this._employees.update((employees) => employees.filter((item) => item.id !== id)),
            error: () => this._error.set("Gagal menghapus karyawan."),
        })
    }

    setQuery(value: string): void {
        this._query.set(value)
    }
}
