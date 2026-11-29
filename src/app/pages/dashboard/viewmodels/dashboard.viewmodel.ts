import { Injectable, computed, inject, signal } from "@angular/core"

import { DashboardPeriod, DashboardSnapshot } from "../models/dashboard.entity"
import { DASHBOARD_REPOSITORY } from "../models/dashboard.repository"

interface ChartRow {
    readonly label: string
    readonly personal: number
    readonly corporate: number
    readonly investment: number
}

const EMPTY_SNAPSHOT: DashboardSnapshot = {
    kpis: [],
    activities: [],
    assets: [],
    monthly: [],
    totalBalance: "",
    change: "",
}

/** ViewModel dashboard: state + data turunan untuk seluruh View dashboard. */
@Injectable()
export class DashboardViewModel {
    private readonly repository = inject(DASHBOARD_REPOSITORY)

    private readonly _snapshot = signal<DashboardSnapshot>(EMPTY_SNAPSHOT)
    private readonly _period = signal<DashboardPeriod>("Monthly")
    private readonly _loading = signal(false)

    readonly loading = this._loading.asReadonly()
    readonly period = this._period.asReadonly()

    readonly periods: { label: DashboardPeriod; value: DashboardPeriod }[] = [
        { label: "Weekly", value: "Weekly" },
        { label: "Monthly", value: "Monthly" },
        { label: "Yearly", value: "Yearly" },
    ]

    readonly kpis = computed(() => this._snapshot().kpis)
    readonly activities = computed(() => this._snapshot().activities)
    readonly assets = computed(() => this._snapshot().assets)
    readonly totalBalance = computed(() => this._snapshot().totalBalance)
    readonly change = computed(() => this._snapshot().change)

    private readonly chartRows = computed<ChartRow[]>(() => {
        const monthly = this._snapshot().monthly

        if (this._period() === "Monthly") {
            return monthly
        }

        if (this._period() === "Weekly") {
            const weeklyTotals = [3200, 4100, 3800, 5200, 4600, 2900, 2400]
            return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, index) => {
                const total = weeklyTotals[index]
                const personal = Math.round(total * 0.4)
                const corporate = Math.round(total * 0.4)
                return { label, personal, corporate, investment: total - personal - corporate }
            })
        }

        const total = monthly.reduce(
            (sum, row) => ({
                personal: sum.personal + row.personal,
                corporate: sum.corporate + row.corporate,
                investment: sum.investment + row.investment,
            }),
            { personal: 0, corporate: 0, investment: 0 },
        )
        return [{ label: "2024", ...total }]
    })

    /** Chart.js data — View tinggal mengikat, tidak menghitung (MVVM). */
    readonly chartData = computed(() => {
        const rows = this.chartRows()
        return {
            labels: rows.map((row) => row.label),
            datasets: [
                {
                    label: "Personal Wallet",
                    data: rows.map((row) => row.personal),
                    backgroundColor: "#6b6b73",
                    borderRadius: 6,
                    borderSkipped: false as const,
                    barPercentage: 0.55,
                },
                {
                    label: "Corporate Wallet",
                    data: rows.map((row) => row.corporate),
                    backgroundColor: "#a1a1a8",
                    borderRadius: 6,
                    borderSkipped: false as const,
                    barPercentage: 0.55,
                },
                {
                    label: "Investment Wallet",
                    data: rows.map((row) => row.investment),
                    backgroundColor: "#e5e5e7",
                    borderRadius: 6,
                    borderSkipped: false as const,
                    barPercentage: 0.55,
                },
            ],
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
                max: 30000,
                ticks: {
                    color: "#8a8a92",
                    stepSize: 5000,
                    callback: (value: number | string) => Number(value).toLocaleString("en-US"),
                },
                grid: { color: "#242428" },
                border: { display: false },
            },
        },
    }

    load(): void {
        this._loading.set(true)
        this.repository.getSnapshot().subscribe({
            next: (snapshot) => {
                this._snapshot.set(snapshot)
                this._loading.set(false)
            },
            error: () => this._loading.set(false),
        })
    }

    setPeriod(period: DashboardPeriod): void {
        this._period.set(period)
    }
}
