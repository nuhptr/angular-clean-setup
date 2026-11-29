import { ChangeDetectionStrategy, Component, input } from "@angular/core"
import { RouterLink, RouterLinkActive } from "@angular/router"
import { Avatar } from "primeng/avatar"
import { ButtonDirective } from "primeng/button"

export interface NavLink {
    readonly label: string
    readonly path: string
    readonly icon: string
}

/** Icon rail: Presentational View memakai PrimeNG button & avatar + Tailwind utility. */
@Component({
    selector: "app-nav",
    imports: [RouterLink, RouterLinkActive, ButtonDirective, Avatar],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
    template: `
        <nav
            class="flex h-full flex-col items-center gap-8 border-r border-border bg-card px-3 py-4"
            aria-label="Navigasi utama">
            <div class="grid size-11 place-items-center rounded-xl border border-border">
                <svg
                    class="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    aria-hidden="true">
                    <path d="m12 2 9 5-9 5-9-5 9-5Z" />
                    <path d="m3 7 9 5 9-5v10l-9 5-9-5V7Z" />
                    <path d="M12 12v10" />
                </svg>
            </div>

            <div class="grid gap-2">
                @for (link of links(); track link.path) {
                    <a
                        pButton
                        [text]="true"
                        severity="secondary"
                        class="grid size-11 place-items-center rounded-xl p-0"
                        routerLinkActive="bg-foreground text-background hover:bg-foreground hover:text-background"
                        [routerLink]="link.path"
                        [attr.title]="link.label"
                        [attr.aria-label]="link.label">
                        @switch (link.icon) {
                            @case ("home") {
                                <svg
                                    class="size-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.75"
                                    aria-hidden="true">
                                    <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10Z" />
                                    <path d="M9 22v-7h6v7" />
                                </svg>
                            }
                            @case ("groups") {
                                <svg
                                    class="size-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.75"
                                    aria-hidden="true">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            }
                            @case ("calendar_month") {
                                <svg
                                    class="size-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.75"
                                    aria-hidden="true">
                                    <rect x="3" y="5" width="18" height="16" rx="2" />
                                    <path d="M16 3v4M8 3v4M3 11h18" />
                                </svg>
                            }
                            @default {
                                <svg
                                    class="size-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.75"
                                    aria-hidden="true">
                                    <path
                                        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                                    <path d="M14 2v6h6M8 13h8M8 17h6" />
                                </svg>
                            }
                        }
                    </a>
                }
            </div>

            <div class="mt-auto grid justify-items-center gap-4">
                <button
                    pButton
                    [text]="true"
                    severity="secondary"
                    class="grid size-9 place-items-center p-0"
                    title="Pengaturan"
                    aria-label="Pengaturan">
                    <svg
                        class="size-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.75"
                        aria-hidden="true">
                        <circle cx="12" cy="12" r="3" />
                        <path
                            d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.64a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.36 9v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" />
                    </svg>
                </button>
                <p-avatar label="AR" shape="circle" styleClass="size-8 text-xs font-semibold" />
            </div>
        </nav>
    `,
})
export class AppNav {
    readonly links = input<readonly NavLink[]>([])
}
