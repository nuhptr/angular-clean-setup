import { ChangeDetectionStrategy, Component, input } from "@angular/core"

/** View presentasional: hanya menerima title, tidak tahu dari mana asalnya (ISP). */
@Component({
    selector: "app-header",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <header class="app-header">
            <h1>{{ title() }}</h1>
        </header>
    `,
    styles: `
        :host {
            display: block;
        }
        .app-header {
            display: flex;
            align-items: center;
            padding: 0.75rem 1rem;
            border-block-end: 1px solid var(--app-border);
            background: var(--app-bg);
        }
        h1 {
            margin: 0;
            font-size: 0.875rem;
            letter-spacing: 0.01em;
        }
    `,
})
export class AppHeader {
    readonly title = input.required<string>()
}
