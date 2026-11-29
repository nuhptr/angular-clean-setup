import { HttpClient } from "@angular/common/http"
import { inject, Injectable } from "@angular/core"
import { Observable } from "rxjs"

import { DashboardSnapshot } from "@models/dashboard/dashboard.entity"
import { DashboardRepository } from "@models/dashboard/dashboard.repository"

/** Mock paling sederhana: satu GET ke public/data/dashboard.json. */
@Injectable()
export class HttpDashboardRepository implements DashboardRepository {
    private readonly http = inject(HttpClient)

    getSnapshot(): Observable<DashboardSnapshot> {
        return this.http.get<DashboardSnapshot>("/data/dashboard.json")
    }
}
