import { Injectable, computed, inject, signal } from "@angular/core"

import { errorMessage } from "@core/errors/app.error"
import {
    AttendanceRecord,
    AttendanceStatus,
    CreateAttendanceInput,
} from "@models/attendance/attendance.entity"
import { ATTENDANCE_REPOSITORY } from "@models/attendance/attendance.repository"

/** ViewModel absensi: state + rekap + use case. */
@Injectable()
export class AttendanceViewModel {
    private readonly repository = inject(ATTENDANCE_REPOSITORY)

    private readonly _records = signal<readonly AttendanceRecord[]>([])
    private readonly _loading = signal(false)
    private readonly _error = signal<string | null>(null)
    private readonly _query = signal("")
    private readonly _status = signal<AttendanceStatus | "all">("all")

    readonly records = this._records.asReadonly()
    readonly loading = this._loading.asReadonly()
    readonly error = this._error.asReadonly()
    readonly query = this._query.asReadonly()
    readonly status = this._status.asReadonly()

    readonly filteredRecords = computed(() => {
        const term = this._query().trim().toLowerCase()
        const status = this._status()
        return this._records().filter((record) => {
            const matchesName = !term || record.employeeName.toLowerCase().includes(term)
            const matchesStatus = status === "all" || record.status === status
            return matchesName && matchesStatus
        })
    })

    readonly total = computed(() => this._records().length)
    readonly presentCount = computed(
        () => this._records().filter((record) => record.status === "present").length,
    )
    readonly leaveCount = computed(
        () => this._records().filter((record) => record.status === "leave").length,
    )

    load(): void {
        this._loading.set(true)
        this._error.set(null)
        this.repository.list().subscribe({
            next: (records) => {
                this._records.set(records)
                this._loading.set(false)
            },
            error: (err: unknown) => {
                this._error.set(errorMessage(err, "Gagal memuat data absensi."))
                this._loading.set(false)
            },
        })
    }

    create(input: CreateAttendanceInput): void {
        this.repository.create(input).subscribe({
            next: (record) => {
                this._records.update((records) => [...records, record])
                this._error.set(null)
            },
            error: (err: unknown) => this._error.set(errorMessage(err, "Gagal menambah absensi.")),
        })
    }

    remove(id: string): void {
        this.repository.remove(id).subscribe({
            next: () =>
                this._records.update((records) => records.filter((record) => record.id !== id)),
            error: (err: unknown) => this._error.set(errorMessage(err, "Gagal menghapus absensi.")),
        })
    }

    setQuery(value: string): void {
        this._query.set(value)
    }

    setStatus(value: AttendanceStatus | "all"): void {
        this._status.set(value)
    }
}
