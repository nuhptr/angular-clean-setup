import { Routes } from "@angular/router"

import { AppLayout } from "./layout"
import { InMemoryDashboardRepository } from "./pages/dashboard"
import { DashboardViewModel, DASHBOARD_REPOSITORY } from "./pages/dashboard"
import { NotFoundPage } from "./pages"

/**
 * Satu layout global membungkus semua page.
 *
 * - `pages/` = page tingkat aplikasi (dashboard, not-found)
 * - `features/<name>/views/` = page milik feature
 * Keduanya adalah children dari AppLayout, jadi mendapat shell yang sama.
 */
export const routes: Routes = [
    {
        path: "",
        component: AppLayout,
        children: [
            { path: "", pathMatch: "full", redirectTo: "dashboard" },
            {
                path: "dashboard",
                providers: [
                    { provide: DASHBOARD_REPOSITORY, useClass: InMemoryDashboardRepository },
                    DashboardViewModel,
                ],
                loadComponent: () =>
                    import("./pages/dashboard/dashboard-page").then((m) => m.DashboardPage),
            },
            {
                path: "employees",
                loadChildren: () =>
                    import("./features/employee/employee.routes").then((m) => m.EMPLOYEE_ROUTES),
            },
            {
                path: "attendance",
                loadChildren: () =>
                    import("./features/attendance/attendance.routes").then(
                        (m) => m.ATTENDANCE_ROUTES,
                    ),
            },
            {
                path: "documents",
                loadChildren: () =>
                    import("./features/documents/document.routes").then((m) => m.DOCUMENT_ROUTES),
            },
            { path: "**", component: NotFoundPage },
        ],
    },
]
