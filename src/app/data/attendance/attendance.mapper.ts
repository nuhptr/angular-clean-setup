import { AttendanceRecord, AttendanceStatus } from "@models/attendance/attendance.entity"
import { AttendanceDto } from "./attendance.dto"

const STATUSES: readonly AttendanceStatus[] = ["present", "absent", "leave"]

function toStatus(value: string): AttendanceStatus {
    return STATUSES.find((status) => status === value) ?? "absent"
}

export function toAttendance(dto: AttendanceDto): AttendanceRecord {
    return {
        id: dto.id,
        employeeName: dto.employee_name,
        date: new Date(dto.date),
        status: toStatus(dto.status),
        note: dto.note,
    }
}
