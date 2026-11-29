/** Model murni feature absensi. */
export type AttendanceStatus = "present" | "absent" | "leave"

export interface AttendanceRecord {
    readonly id: string
    readonly employeeName: string
    readonly date: Date
    readonly status: AttendanceStatus
    readonly note: string
}

export interface CreateAttendanceInput {
    readonly employeeName: string
    readonly date: string
    readonly status: AttendanceStatus
    readonly note: string
}
