import { DatePipe } from "@angular/common"
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core"

import { AttendanceRecord } from "@models/attendance/attendance.entity"

@Component({
    selector: "app-attendance-list",
    imports: [DatePipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./attendance-list.html",
})
export class AttendanceList {
    readonly records = input<readonly AttendanceRecord[]>([])
    readonly remove = output<AttendanceRecord>()
}
