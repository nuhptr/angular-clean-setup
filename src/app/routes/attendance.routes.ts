import { Routes } from "@angular/router"
import { HttpAttendanceRepository } from "@data/attendance/http-attendance.repository"
import { ATTENDANCE_REPOSITORY } from "@models/attendance/attendance.repository"
import { AttendanceViewModel } from "@viewmodels/attendance.viewmodel"

/** Provider lokal route: ganti useClass untuk pindah endpoint/backend lain. */
export const ATTENDANCE_ROUTES: Routes = [
    {
        path: "",
        providers: [
            { provide: ATTENDANCE_REPOSITORY, useClass: HttpAttendanceRepository },
            AttendanceViewModel,
        ],
        loadComponent: () =>
            import("@views/attendance/attendance-page").then((m) => m.AttendancePage),
    },
]
