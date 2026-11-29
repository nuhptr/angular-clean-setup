import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core"

import { APP_ENV } from "@core/config/env"
import { AttendanceViewModel } from "@viewmodels/attendance.viewmodel"
import { AttendanceForm } from "./attendance-form"
import { AttendanceList } from "./attendance-list"

@Component({
    selector: "app-attendance-page",
    imports: [AttendanceForm, AttendanceList],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./attendance-page.html",
    host: { class: "block" },
})
export class AttendancePage implements OnInit {
    private readonly env = inject(APP_ENV)

    protected readonly viewModel = inject(AttendanceViewModel)
    protected readonly placeholder = this.env.texts.searchAttendance

    ngOnInit(): void {
        this.viewModel.load()
    }
}
