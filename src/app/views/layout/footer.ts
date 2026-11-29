import { ChangeDetectionStrategy, Component, input } from "@angular/core"

@Component({
    selector: "app-footer",
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
    template: `
        <footer
            class="border-t border-border bg-background px-6 py-4 text-xs text-muted-foreground">
            <h6>{{ footerTitle() }}</h6>
        </footer>
    `,
})
export class AppFooter {
    readonly footerTitle = input.required<string>()
}
