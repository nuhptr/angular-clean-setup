import { ChangeDetectionStrategy, Component } from "@angular/core"

@Component({
    selector: "app-footer",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <footer class="app-footer">
            <small>Angular Clean Setup · MVVM + SOLID</small>
        </footer>
    `,
    styles: `
        :host {
            display: block;
        }
        .app-footer {
            padding: 0.6rem 1rem;
            border-block-start: 1px solid var(--app-border);
            color: var(--app-muted);
            background: var(--app-bg);
        }
    `,
})
export class AppFooter {}
