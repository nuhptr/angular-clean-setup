import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core"

import { AttendanceViewModel } from "../viewmodels/attendance.viewmodel"
import { AttendanceForm } from "./attendance-form"
import { AttendanceList } from "./attendance-list"

@Component({
    selector: "app-attendance-page",
    imports: [AttendanceForm, AttendanceList],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./attendance-page.html",
    styleUrl: "./attendance-page.css",
})
export class AttendancePage implements OnInit {
    protected readonly viewModel = inject(AttendanceViewModel)

    ngOnInit(): void {
        this.viewModel.load()
    }
}
