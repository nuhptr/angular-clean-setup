import { Injectable } from "@angular/core"
import { Observable, of } from "rxjs"

import { AttendanceRecord, CreateAttendanceInput } from "../models/attendance.entity"
import { AttendanceRepository } from "../models/attendance.repository"
import { AttendanceDto } from "./attendance.dto"
import { toAttendance } from "./attendance.mapper"

/** Implementasi sementara; ganti lewat provider route saat backend siap. */
@Injectable()
export class InMemoryAttendanceRepository implements AttendanceRepository {
    private readonly records: AttendanceDto[] = [
        {
            id: "att-1",
            employee_name: "Rina Kartika",
            date: "2026-11-25",
            status: "present",
            note: "",
        },
        {
            id: "att-2",
            employee_name: "Bagas Pratama",
            date: "2026-11-25",
            status: "leave",
            note: "Cuti tahunan",
        },
        {
            id: "att-3",
            employee_name: "Sinta Dewi",
            date: "2026-11-26",
            status: "absent",
            note: "Sakit",
        },
    ]

    private sequence = 4

    list(): Observable<readonly AttendanceRecord[]> {
        return of(this.records.map(toAttendance))
    }

    create(input: CreateAttendanceInput): Observable<AttendanceRecord> {
        const dto: AttendanceDto = {
            id: `att-${this.sequence++}`,
            employee_name: input.employeeName,
            date: input.date,
            status: input.status,
            note: input.note,
        }
        this.records.push(dto)
        return of(toAttendance(dto))
    }

    remove(id: string): Observable<void> {
        const index = this.records.findIndex((record) => record.id === id)
        if (index >= 0) {
            this.records.splice(index, 1)
        }
        return of(undefined)
    }
}
