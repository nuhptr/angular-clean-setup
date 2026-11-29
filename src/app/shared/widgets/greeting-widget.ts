import { ChangeDetectionStrategy, Component, input } from "@angular/core"

@Component({
    selector: "app-greeting-widget",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: "<p>Hello, {{ name() }}!</p>",
})
export class GreetingWidgetComponent {
    readonly name = input("World")
}
