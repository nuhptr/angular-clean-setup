import { ChangeDetectionStrategy, Component, input } from "@angular/core"

/** View presentasional: hanya menerima title, tidak tahu dari mana asalnya (ISP). */
@Component({
    selector: "app-header",
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
    template: `
        <header class="flex items-center border-b border-border bg-background px-6 py-4">
            <h1 class="m-0 text-sm font-medium tracking-wide">{{ title() }}</h1>
        </header>
    `,
})
export class AppHeader {
    readonly title = input.required<string>()
}
