import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core"
import { FormsModule } from "@angular/forms"

import { DocumentStatus } from "@models/documents/document.entity"
import { DocumentViewModel } from "@viewmodels/document.viewmodel"

@Component({
    selector: "app-document-form",
    imports: [FormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./document-form.html",
})
export class DocumentForm {
    protected readonly viewModel = inject(DocumentViewModel)

    protected readonly title = signal("")
    protected readonly category = signal("HR")
    protected readonly owner = signal("")
    protected readonly status = signal<DocumentStatus>("draft")

    protected submit(): void {
        const title = this.title().trim()
        const owner = this.owner().trim()
        if (!title || !owner) return

        this.viewModel.create({
            title,
            category: this.category().trim() || "Umum",
            owner,
            status: this.status(),
        })
        this.title.set("")
        this.owner.set("")
        this.status.set("draft")
    }
}
