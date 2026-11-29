import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core"

import { APP_ENV } from "@core/config/env"
import { Employee } from "@models/employees/employee.entity"
import { EmployeeViewModel } from "@viewmodels/employee.viewmodel"
import { EmployeeForm } from "./employee-form"
import { EmployeeTable } from "./employee-table"

/** Container View: satu-satunya yang berbicara ke ViewModel. */
@Component({
    selector: "app-employee-page",
    imports: [EmployeeForm, EmployeeTable],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./employee-page.html",
    host: { class: "block" },
})
export class EmployeePage implements OnInit {
    private readonly env = inject(APP_ENV)

    protected readonly viewModel = inject(EmployeeViewModel)
    protected readonly placeholder = this.env.texts.searchEmployees

    ngOnInit(): void {
        this.viewModel.load()
    }

    protected onSelect(employee: Employee): void {
        this.viewModel.setQuery(employee.name)
    }
}
