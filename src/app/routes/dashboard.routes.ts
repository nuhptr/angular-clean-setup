import { Routes } from "@angular/router"
import { HttpDashboardRepository } from "@data/dashboard/http-dashboard.repository"
import { DASHBOARD_REPOSITORY } from "@models/dashboard/dashboard.repository"
import { DashboardViewModel } from "@viewmodels/dashboard.viewmodel"

/** Provider lokal route: ganti useClass untuk pindah endpoint/backend lain. */
export const DASHBOARD_ROUTES: Routes = [
    {
        path: "",
        providers: [
            { provide: DASHBOARD_REPOSITORY, useClass: HttpDashboardRepository },
            DashboardViewModel,
        ],
        loadComponent: () => import("@views/dashboard/dashboard-page").then((m) => m.DashboardPage),
    },
]
