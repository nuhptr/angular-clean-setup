import { Injectable, computed, inject, signal } from "@angular/core"

import { errorMessage } from "@core/errors/app.error"
import {
    AttendanceRow,
    AttendanceStatus,
    DashboardPeriod,
    DashboardSnapshot,
} from "@models/dashboard/dashboard.entity"
import { DASHBOARD_REPOSITORY } from "@models/dashboard/dashboard.repository"

const EMPTY_SNAPSHOT: DashboardSnapshot = {
    kpis: [],
    activities: [],
    units: [],
    attendance: [],
    totalEmployees: "",
    attendanceRate: "",
}

const STATUS_COLOR: Record<AttendanceStatus, string> = {
    Hadir: "#4ade80",
    Cuti: "#fbbf24",
    Absen: "#f87171",
}

/** ViewModel dashboard HR: state + data turunan untuk seluruh View dashboard. */
@Injectable()
export class DashboardViewModel {
    private readonly repository = inject(DASHBOARD_REPOSITORY)

    private readonly _snapshot = signal<DashboardSnapshot>(EMPTY_SNAPSHOT)
    private readonly _period = signal<DashboardPeriod>("Monthly")
    private readonly _loading = signal(false)
    private readonly _error = signal<string | null>(null)

    readonly loading = this._loading.asReadonly()
    readonly error = this._error.asReadonly()
    readonly period = this._period.asReadonly()

    readonly periods: { label: DashboardPeriod; value: DashboardPeriod }[] = [
        { label: "Weekly", value: "Weekly" },
        { label: "Monthly", value: "Monthly" },
        { label: "Yearly", value: "Yearly" },
    ]

    readonly kpis = computed(() => this._snapshot().kpis)
    readonly activities = computed(() => this._snapshot().activities)
    readonly units = computed(() => this._snapshot().units)
    readonly totalEmployees = computed(() => this._snapshot().totalEmployees)
    readonly attendanceRate = computed(() => this._snapshot().attendanceRate)

    private readonly chartRows = computed<AttendanceRow[]>(() => {
        const monthly = this._snapshot().attendance

        if (this._period() === "Monthly") return monthly

        if (this._period() === "Weekly") {
            return [
                ["Sen", 720, 90, 40],
                ["Sel", 810, 60, 30],
                ["Rab", 780, 75, 45],
                ["Kam", 850, 50, 20],
                ["Jum", 830, 65, 25],
                ["Sab", 410, 30, 15],
                ["Min", 390, 25, 10],
            ].map(([label, hadir, cuti, absen]) => ({
                label: label as string,
                hadir: hadir as number,
                cuti: cuti as number,
                absen: absen as number,
            }))
        }

        const totals = monthly.reduce(
            (sum, row) => ({
                hadir: sum.hadir + row.hadir,
                cuti: sum.cuti + row.cuti,
                absen: sum.absen + row.absen,
            }),
            { hadir: 0, cuti: 0, absen: 0 },
        )
        return [{ label: "2026", ...totals }]
    })

    /** Chart.js data — View tinggal mengikat, tidak menghitung (MVVM). */
    readonly chartData = computed(() => {
        const rows = this.chartRows()
        const statuses: AttendanceStatus[] = ["Hadir", "Cuti", "Absen"]
        return {
            labels: rows.map((row) => row.label),
            datasets: statuses.map((status) => ({
                label: status,
                data: rows.map((row) => row[status.toLowerCase() as "hadir" | "cuti" | "absen"]),
                backgroundColor: STATUS_COLOR[status],
                borderRadius: 6,
                borderSkipped: false as const,
                barPercentage: 0.55,
            })),
        }
    })

    readonly chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: "#1c1c20",
                titleColor: "#f4f4f5",
                bodyColor: "#d4d4d8",
                padding: 12,
            },
        },
        scales: {
            x: {
                stacked: true,
                grid: { display: false },
                ticks: { color: "#8a8a92" },
                border: { color: "#26262a" },
            },
            y: {
                stacked: true,
                beginAtZero: true,
                ticks: {
                    color: "#8a8a92",
                    stepSize: 2000,
                    callback: (value: number | string) => Number(value).toLocaleString("en-US"),
                },
                grid: { color: "#242428" },
                border: { display: false },
            },
        },
    }

    load(): void {
        this._loading.set(true)
        this._error.set(null)
        this.repository.getSnapshot().subscribe({
            next: (snapshot) => {
                this._snapshot.set(snapshot)
                this._loading.set(false)
            },
            error: (err: unknown) => {
                this._error.set(errorMessage(err, "Gagal memuat data HR."))
                this._loading.set(false)
            },
        })
    }

    setPeriod(period: DashboardPeriod): void {
        this._period.set(period)
    }
}
