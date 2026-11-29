import { Routes } from "@angular/router"
import { HttpDocumentRepository } from "@data/documents/http-document.repository"
import { DOCUMENT_REPOSITORY } from "@models/documents/document.repository"
import { DocumentViewModel } from "@viewmodels/document.viewmodel"

/** Provider lokal route: ganti useClass untuk pindah endpoint/backend lain. */
export const DOCUMENT_ROUTES: Routes = [
    {
        path: "",
        providers: [
            { provide: DOCUMENT_REPOSITORY, useClass: HttpDocumentRepository },
            DocumentViewModel,
        ],
        loadComponent: () => import("@views/documents/document-page").then((m) => m.DocumentPage),
    },
]
