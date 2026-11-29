import { Routes } from "@angular/router"

import { DOCUMENT_REPOSITORY } from "./models/document.repository"
import { InMemoryDocumentRepository } from "./data/in-memory-document.repository"
import { DocumentViewModel } from "./viewmodels/document.viewmodel"

export const DOCUMENT_ROUTES: Routes = [
    {
        path: "",
        providers: [
            { provide: DOCUMENT_REPOSITORY, useClass: InMemoryDocumentRepository },
            DocumentViewModel,
        ],
        loadComponent: () => import("./views/document-page").then((m) => m.DocumentPage),
    },
]
