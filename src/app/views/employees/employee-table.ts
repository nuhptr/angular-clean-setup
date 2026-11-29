import { DatePipe } from "@angular/common"
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core"

import { Employee } from "@models/employees/employee.entity"

/** View presentational: hanya render + emit, tidak inject ViewModel (ISP/SRP). */
@Component({
    selector: "app-employee-table",
    imports: [DatePipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./employee-table.html",
})
export class EmployeeTable {
    readonly employees = input<readonly Employee[]>([])
    readonly select = output<Employee>()
    readonly remove = output<Employee>()
}
