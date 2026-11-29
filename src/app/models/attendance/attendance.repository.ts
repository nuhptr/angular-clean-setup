import { InjectionToken } from "@angular/core"
import { Observable } from "rxjs"

import { AttendanceRecord, CreateAttendanceInput } from "./attendance.entity"

export interface AttendanceRepository {
    list(): Observable<readonly AttendanceRecord[]>
    create(input: CreateAttendanceInput): Observable<AttendanceRecord>
    remove(id: string): Observable<void>
}

export const ATTENDANCE_REPOSITORY = new InjectionToken<AttendanceRepository>(
    "ATTENDANCE_REPOSITORY",
)
