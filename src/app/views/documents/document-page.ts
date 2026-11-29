import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core"

import { APP_ENV } from "@core/config/env"
import { DocumentViewModel } from "@viewmodels/document.viewmodel"
import { DocumentForm } from "./document-form"
import { DocumentList } from "./document-list"

@Component({
    selector: "app-document-page",
    imports: [DocumentForm, DocumentList],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./document-page.html",
    host: { class: "block" },
})
export class DocumentPage implements OnInit {
    private readonly env = inject(APP_ENV)

    protected readonly viewModel = inject(DocumentViewModel)
    protected readonly placeholder = this.env.texts.searchDocuments

    ngOnInit(): void {
        this.viewModel.load()
    }
}
