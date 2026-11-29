import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"

import { EmployeeRole } from "@models/employees/employee.entity"
import { EmployeeViewModel } from "@viewmodels/employee.viewmodel"

/**
 * View (form). Memanggil ViewModel secara langsung — ini View turunan, bukan
 * presentational murni. Table tetap presentational lewat input()/output().
 */
@Component({
    selector: "app-employee-form",
    imports: [FormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./employee-form.html",
})
export class EmployeeForm {
    protected readonly viewModel = inject(EmployeeViewModel)

    protected readonly name = signal("")
    protected readonly email = signal("")
    protected readonly role = signal<EmployeeRole>("staff")

    protected submit(): void {
        const name = this.name().trim()
        const email = this.email().trim()
        if (!name || !email) return

        this.viewModel.create({ name, email, role: this.role() })
        this.name.set("")
        this.email.set("")
        this.role.set("staff")
    }
}
