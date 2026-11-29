import { ChangeDetectionStrategy, Component, input } from "@angular/core"
import { ButtonDirective } from "primeng/button"
import { Tag } from "primeng/tag"

import { UnitShare } from "@models/dashboard/dashboard.entity"

/** Presentational View: komposisi divisi + tombol aksi PrimeNG. */
@Component({
    selector: "app-team-composition",
    imports: [ButtonDirective, Tag],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./team-composition.html",
})
export class TeamComposition {
    readonly units = input<UnitShare[]>([])
    readonly totalEmployees = input.required<string>()
    readonly attendanceRate = input.required<string>()
}
