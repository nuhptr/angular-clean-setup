import { Routes } from "@angular/router"
import { AppLayout } from "@views/layout/app-layout"
import { NotFoundPage } from "@views/not-found/not-found-page"

/**
 * Satu layout global membungkus semua halaman.
 * Semua route domain dikelompokkan di `src/app/routes/` dan di-lazy-load.
 */
export const routes: Routes = [
    {
        path: "",
        component: AppLayout,
        children: [
            { path: "", pathMatch: "full", redirectTo: "dashboard" },
            {
                path: "dashboard",
                loadChildren: () =>
                    import("@routes/dashboard.routes").then((m) => m.DASHBOARD_ROUTES),
            },
            {
                path: "employees",
                loadChildren: () =>
                    import("@routes/employees.routes").then((m) => m.EMPLOYEE_ROUTES),
            },
            {
                path: "attendance",
                loadChildren: () =>
                    import("@routes/attendance.routes").then((m) => m.ATTENDANCE_ROUTES),
            },
            {
                path: "documents",
                loadChildren: () =>
                    import("@routes/documents.routes").then((m) => m.DOCUMENT_ROUTES),
            },
            { path: "**", component: NotFoundPage },
        ],
    },
]
