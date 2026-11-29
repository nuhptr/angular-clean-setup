import { Injectable } from "@angular/core"
import { map, Observable } from "rxjs"

import { jsonData } from "@core/json-data"
import { AttendanceRecord, CreateAttendanceInput } from "@models/attendance/attendance.entity"
import { AttendanceRepository } from "@models/attendance/attendance.repository"
import { AttendanceDto } from "./attendance.dto"
import { toAttendance } from "./attendance.mapper"

/** Mock paling sederhana: baca public/data/attendance.json, CRUD lokal. */
@Injectable()
export class HttpAttendanceRepository implements AttendanceRepository {
    private readonly source = jsonData<AttendanceDto>("/data/attendance.json")

    list(): Observable<readonly AttendanceRecord[]> {
        return this.source.list().pipe(map((rows) => rows.map(toAttendance)))
    }

    create(input: CreateAttendanceInput): Observable<AttendanceRecord> {
        const dto: Omit<AttendanceDto, "id"> = {
            employee_name: input.employeeName,
            date: input.date,
            status: input.status,
            note: input.note,
        }

        return this.source.create(dto, "att").pipe(map(toAttendance))
    }

    remove(id: string): Observable<void> {
        return this.source.remove(id)
    }
}
