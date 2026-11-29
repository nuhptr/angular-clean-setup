import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core"
import { HlmBadge } from "@spartan-ng/helm/badge"
import { HlmCard } from "@spartan-ng/helm/card"

import { Kpi } from "../models/dashboard.entity"

/** Presentational View: satu kartu metrik, hanya menerima data (SRP/ISP). */
@Component({
    selector: "app-kpi-card",
    imports: [HlmBadge, HlmCard],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <article hlmCard class="gap-3 px-4">
            <div class="flex items-start justify-between gap-2">
                <span class="text-sm text-muted-foreground">{{ kpi().label }}</span>
                <span
                    class="grid size-8 place-items-center rounded-lg bg-muted text-muted-foreground">
                    @switch (kpi().icon) {
                        @case ("wallet") {
                            <svg
                                class="size-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                aria-hidden="true">
                                <path
                                    d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5" />
                                <path d="M16 13h3" />
                            </svg>
                        }
                        @case ("swap_horiz") {
                            <svg
                                class="size-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                aria-hidden="true">
                                <path d="M7 7h14m-3-3 3 3-3 3M17 17H3m3-3-3 3 3 3" />
                            </svg>
                        }
                        @case ("bolt") {
                            <svg
                                class="size-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                aria-hidden="true">
                                <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />
                            </svg>
                        }
                        @default {
                            <svg
                                class="size-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                aria-hidden="true">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                            </svg>
                        }
                    }
                </span>
            </div>

            <strong class="text-2xl font-semibold leading-none tracking-tight">
                {{ kpi().value }}
            </strong>

            <span hlmBadge variant="secondary" [class]="badgeClass()">{{ kpi().badge }}</span>
        </article>
    `,
})
export class KpiCard {
    readonly kpi = input.required<Kpi>()

    protected readonly badgeClass = computed(() =>
        this.kpi().tone === "live"
            ? "bg-blue-500/15 text-blue-400 hover:bg-blue-500/15"
            : "bg-green-500/15 text-green-400 hover:bg-green-500/15",
    )
}
