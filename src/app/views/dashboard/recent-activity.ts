import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from "@angular/core"
import { ButtonDirective } from "primeng/button"
import { TableModule } from "primeng/table"
import { Tag } from "primeng/tag"

import { APP_ENV } from "@core/config/env"
import { ActivityRow } from "@models/dashboard/dashboard.entity"

/** Presentational View: tabel PrimeNG + paginator, tanpa ViewModel. */
@Component({
    selector: "app-recent-activity",
    imports: [ButtonDirective, Tag, TableModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./recent-activity.html",
})
export class RecentActivity {
    private readonly env = inject(APP_ENV)

    readonly rows = input<ActivityRow[]>([])
    protected readonly activityBadge = this.env.texts.activityBadge

    protected readonly page = signal(1)
    protected readonly pageSize = 3

    protected readonly totalPages = computed(() =>
        Math.max(1, Math.ceil(this.rows().length / this.pageSize)),
    )

    protected readonly pageNumbers = computed(() =>
        Array.from({ length: this.totalPages() }, (_, index) => index + 1),
    )

    protected readonly visibleRows = computed(() => {
        const start = (this.page() - 1) * this.pageSize
        return this.rows().slice(start, start + this.pageSize)
    })

    protected readonly from = computed(() =>
        this.rows().length === 0 ? 0 : (this.page() - 1) * this.pageSize + 1,
    )

    protected readonly to = computed(() =>
        Math.min(this.page() * this.pageSize, this.rows().length),
    )

    protected goTo(page: number): void {
        if (page >= 1 && page <= this.totalPages()) {
            this.page.set(page)
        }
    }
}
