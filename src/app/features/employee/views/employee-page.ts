import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core"

import { Employee } from "../models/employee.entity"
import { EmployeeViewModel } from "../viewmodels/employee.viewmodel"
import { EmployeeForm } from "./employee-form"
import { EmployeeTable } from "./employee-table"

/** Container View: satu-satunya yang berbicara ke ViewModel. */
@Component({
    selector: "app-employee-page",
    imports: [EmployeeForm, EmployeeTable],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./employee-page.html",
    styleUrl: "./employee-page.css",
})
export class EmployeePage implements OnInit {
    protected readonly viewModel = inject(EmployeeViewModel)

    ngOnInit(): void {
        this.viewModel.load()
    }

    protected onSelect(employee: Employee): void {
        this.viewModel.setQuery(employee.name)
    }
}
