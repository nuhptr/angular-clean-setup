import { Routes } from "@angular/router"
import { HttpEmployeeRepository } from "@data/employees/http-employee.repository"
import { EMPLOYEE_REPOSITORY } from "@models/employees/employee.repository"
import { EmployeeViewModel } from "@viewmodels/employee.viewmodel"

/** Provider lokal route: ganti useClass untuk pindah endpoint/backend lain. */
export const EMPLOYEE_ROUTES: Routes = [
    {
        path: "",
        providers: [
            { provide: EMPLOYEE_REPOSITORY, useClass: HttpEmployeeRepository },
            EmployeeViewModel,
        ],
        loadComponent: () => import("@views/employees/employee-page").then((m) => m.EmployeePage),
    },
]
