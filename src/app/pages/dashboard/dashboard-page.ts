import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from "@angular/core"
import { HlmButton } from "@spartan-ng/helm/button"
import { HlmDatePickerImports } from "@spartan-ng/helm/date-picker"
import { HlmInput } from "@spartan-ng/helm/input"
import { HlmToggleGroupImports } from "@spartan-ng/helm/toggle-group"

import { DashboardViewModel } from "./viewmodels/dashboard.viewmodel"
import { KpiCard } from "./views/kpi-card"
import { PortfolioActivity } from "./views/portfolio-activity"
import { RecentActivity } from "./views/recent-activity"
import { WalletMix } from "./views/wallet-mix"

/** Container View: satu-satunya yang berbicara ke DashboardViewModel. */
@Component({
    selector: "app-dashboard-page",
    imports: [
        HlmButton,
        HlmInput,
        ...HlmDatePickerImports,
        ...HlmToggleGroupImports,
        KpiCard,
        PortfolioActivity,
        RecentActivity,
        WalletMix,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./dashboard-page.html",
})
export class DashboardPage implements OnInit {
    protected readonly viewModel = inject(DashboardViewModel)
    protected readonly dateRange = signal<[Date, Date] | null>(null)

    ngOnInit(): void {
        this.viewModel.load()
    }
}
