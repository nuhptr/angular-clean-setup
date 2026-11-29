/** Model murni dashboard portofolio. */
export type KpiTone = "positive" | "live" | "low"
export type DashboardPeriod = "Weekly" | "Monthly" | "Yearly"

export interface Kpi {
    readonly id: string
    readonly label: string
    readonly value: string
    readonly icon: string
    readonly badge: string
    readonly tone: KpiTone
}

export interface ActivityRow {
    readonly id: string
    readonly name: string
    readonly initials: string
    readonly coin: "BTC" | "ETH"
    readonly date: string
    readonly process: "Buy" | "Sell"
}

export interface WalletAsset {
    readonly code: string
    readonly share: number
    readonly value: string
    readonly color: string
}

export interface MonthlyActivity {
    readonly label: string
    readonly personal: number
    readonly corporate: number
    readonly investment: number
}

export interface DashboardSnapshot {
    readonly kpis: Kpi[]
    readonly activities: ActivityRow[]
    readonly assets: WalletAsset[]
    readonly monthly: MonthlyActivity[]
    readonly totalBalance: string
    readonly change: string
}
