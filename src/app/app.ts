import { Component, ChangeDetectionStrategy } from "@angular/core"
import { RouterOutlet } from "@angular/router"

/** Root View: hanya outlet. Shell ada di views/layout/, halaman fitur di views/. */
@Component({
    selector: "app-root",
    imports: [RouterOutlet],
    templateUrl: "./app.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
})
export class App {}
