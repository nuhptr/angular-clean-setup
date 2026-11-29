/** Model murni dashboard HR — metrik kehadiran, tim, dan aktivitas karyawan. */
export type KpiTone = "positive" | "live" | "warning"
export type DashboardPeriod = "Weekly" | "Monthly" | "Yearly"
export type AttendanceStatus = "Hadir" | "Cuti" | "Absen"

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
    readonly division: string
    readonly date: string
    readonly status: AttendanceStatus
}

export interface UnitShare {
    readonly name: string
    readonly share: number
    readonly value: string
    readonly color: string
}

export interface AttendanceRow {
    readonly label: string
    readonly hadir: number
    readonly cuti: number
    readonly absen: number
}

export interface DashboardSnapshot {
    readonly kpis: Kpi[]
    readonly activities: ActivityRow[]
    readonly units: UnitShare[]
    readonly attendance: AttendanceRow[]
    readonly totalEmployees: string
    readonly attendanceRate: string
}
