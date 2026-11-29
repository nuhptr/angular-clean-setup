import { ChangeDetectionStrategy, Component, computed, input, signal } from "@angular/core"
import { HlmBadge } from "@spartan-ng/helm/badge"
import { HlmButton } from "@spartan-ng/helm/button"
import { HlmTableImports } from "@spartan-ng/helm/table"

import { ActivityRow } from "../models/dashboard.entity"

/** Presentational View: tabel Spartan + paginator Tailwind, tanpa ViewModel. */
@Component({
    selector: "app-recent-activity",
    imports: [HlmButton, HlmBadge, ...HlmTableImports],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./recent-activity.html",
})
export class RecentActivity {
    readonly rows = input<ActivityRow[]>([])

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
