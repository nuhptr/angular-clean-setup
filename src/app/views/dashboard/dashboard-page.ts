import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { ButtonDirective } from "primeng/button"
import { DatePicker } from "primeng/datepicker"
import { InputText } from "primeng/inputtext"
import { SelectButton } from "primeng/selectbutton"

import { APP_ENV } from "@core/config/env"
import { DashboardViewModel } from "@viewmodels/dashboard.viewmodel"
import { KpiCard } from "./kpi-card"
import { AttendanceChart } from "./attendance-chart"
import { RecentActivity } from "./recent-activity"
import { TeamComposition } from "./team-composition"

/** Container View: satu-satunya yang berbicara ke DashboardViewModel. */
@Component({
    selector: "app-dashboard-page",
    imports: [
        FormsModule,
        ButtonDirective,
        InputText,
        DatePicker,
        SelectButton,
        KpiCard,
        AttendanceChart,
        RecentActivity,
        TeamComposition,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./dashboard-page.html",
})
export class DashboardPage implements OnInit {
    private readonly env = inject(APP_ENV)

    protected readonly viewModel = inject(DashboardViewModel)
    protected readonly texts = this.env.texts
    protected readonly dateRange = signal<Date[] | null>(null)

    ngOnInit(): void {
        this.viewModel.load()
    }
}
