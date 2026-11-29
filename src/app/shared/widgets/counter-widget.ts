import { ChangeDetectionStrategy, Component, signal } from "@angular/core"

/** Presentational widget dengan state UI lokal memakai signal (konsisten dengan ViewModel). */
@Component({
    selector: "app-counter-widget",
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <button type="button" (click)="decrement()">−</button>
        <span>{{ count() }}</span>
        <button type="button" (click)="increment()">+</button>
    `,
})
export class CounterWidgetComponent {
    private readonly _count = signal(0)

    readonly count = this._count.asReadonly()

    increment(): void {
        this._count.update((value) => value + 1)
    }

    decrement(): void {
        this._count.update((value) => value - 1)
    }
}
