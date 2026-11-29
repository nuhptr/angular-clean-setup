import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core"

import { DocumentViewModel } from "../viewmodels/document.viewmodel"
import { DocumentForm } from "./document-form"
import { DocumentList } from "./document-list"

@Component({
    selector: "app-document-page",
    imports: [DocumentForm, DocumentList],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./document-page.html",
    styleUrl: "./document-page.css",
})
export class DocumentPage implements OnInit {
    protected readonly viewModel = inject(DocumentViewModel)

    ngOnInit(): void {
        this.viewModel.load()
    }
}
