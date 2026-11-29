import { Component, ChangeDetectionStrategy } from "@angular/core"
import { RouterOutlet } from "@angular/router"

/** Root View: hanya outlet. Shell ada di layout/, page awal ada di pages/. */
@Component({
    selector: "app-root",
    imports: [RouterOutlet],
    templateUrl: "./app.html",
    changeDetection: ChangeDetectionStrategy.Eager,
    host: { class: "block" },
})
export class App {}
