import { Routes } from "@angular/router"

import { EMPLOYEE_REPOSITORY } from "./models/employee.repository"
import { InMemoryEmployeeRepository } from "./data/in-memory-employee.repository"
import { EmployeeViewModel } from "./viewmodels/employee.viewmodel"

/** Provider lokal feature: ganti useClass untuk pindah ke HTTP tanpa edit file lain. */
export const EMPLOYEE_ROUTES: Routes = [
    {
        path: "",
        providers: [
            { provide: EMPLOYEE_REPOSITORY, useClass: InMemoryEmployeeRepository },
            EmployeeViewModel,
        ],
        loadComponent: () => import("./views/employee-page").then((m) => m.EmployeePage),
    },
]
