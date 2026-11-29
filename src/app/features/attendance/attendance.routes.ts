import { Routes } from "@angular/router"

import { ATTENDANCE_REPOSITORY } from "./models/attendance.repository"
import { InMemoryAttendanceRepository } from "./data/in-memory-attendance.repository"
import { AttendanceViewModel } from "./viewmodels/attendance.viewmodel"

export const ATTENDANCE_ROUTES: Routes = [
    {
        path: "",
        providers: [
            { provide: ATTENDANCE_REPOSITORY, useClass: InMemoryAttendanceRepository },
            AttendanceViewModel,
        ],
        loadComponent: () => import("./views/attendance-page").then((m) => m.AttendancePage),
    },
]
