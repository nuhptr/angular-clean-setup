import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core"
import { Card } from "primeng/card"
import { Tag } from "primeng/tag"

import { Kpi } from "@models/dashboard/dashboard.entity"

/** Presentational View: satu kartu metrik HR PrimeNG, hanya menerima data (SRP/ISP). */
@Component({
    selector: "app-kpi-card",
    imports: [Card, Tag],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <p-card styleClass="h-full border border-border bg-card shadow-none">
            <div class="grid gap-3">
                <div class="flex items-start justify-between gap-2">
                    <span class="text-sm text-muted-foreground">{{ kpi().label }}</span>
                    <span
                        class="grid size-8 place-items-center rounded-lg bg-muted text-muted-foreground">
                        @switch (kpi().icon) {
                            @case ("groups") {
                                <svg
                                    class="size-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    aria-hidden="true">
                                    <circle cx="9" cy="8" r="3" />
                                    <path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                                    <path d="M16 5a3 3 0 0 1 0 6" />
                                    <path d="M17 14a4 4 0 0 1 4 4v2" />
                                </svg>
                            }
                            @case ("check") {
                                <svg
                                    class="size-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="m8 12 3 3 5-6" />
                                </svg>
                            }
                            @case ("calendar") {
                                <svg
                                    class="size-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    aria-hidden="true">
                                    <rect x="3" y="5" width="18" height="16" rx="2" />
                                    <path d="M16 3v4M8 3v4M3 11h18" />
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
                                    <path
                                        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                                    <path d="M14 2v6h6M8 13h8M8 17h6" />
                                </svg>
                            }
                        }
                    </span>
                </div>

                <strong class="text-2xl font-semibold leading-none tracking-tight">
                    {{ kpi().value }}
                </strong>

                <div>
                    <p-tag [value]="kpi().badge" [severity]="tagSeverity()" [rounded]="true" />
                </div>
            </div>
        </p-card>
    `,
})
export class KpiCard {
    readonly kpi = input.required<Kpi>()

    protected readonly tagSeverity = computed(() => {
        const tone = this.kpi().tone
        if (tone === "warning") return "warn"
        if (tone === "live") return "info"
        return "success"
    })
}
