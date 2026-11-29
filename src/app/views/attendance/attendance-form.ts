import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"

import { AttendanceStatus } from "@models/attendance/attendance.entity"
import { AttendanceViewModel } from "@viewmodels/attendance.viewmodel"

@Component({
    selector: "app-attendance-form",
    imports: [FormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./attendance-form.html",
})
export class AttendanceForm {
    protected readonly viewModel = inject(AttendanceViewModel)

    protected readonly employeeName = signal("")
    protected readonly date = signal(new Date().toISOString().slice(0, 10))
    protected readonly status = signal<AttendanceStatus>("present")
    protected readonly note = signal("")

    protected submit(): void {
        const employeeName = this.employeeName().trim()
        if (!employeeName || !this.date()) return

        this.viewModel.create({
            employeeName,
            date: this.date(),
            status: this.status(),
            note: this.note().trim(),
        })
        this.employeeName.set("")
        this.note.set("")
        this.status.set("present")
    }
}
