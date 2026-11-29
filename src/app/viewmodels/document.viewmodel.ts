import { Injectable, computed, inject, signal } from "@angular/core"

import { errorMessage } from "@core/errors/app.error"
import {
    CreateDocumentInput,
    DocumentRecord,
    DocumentStatus,
} from "@models/documents/document.entity"
import { DOCUMENT_REPOSITORY } from "@models/documents/document.repository"

@Injectable()
export class DocumentViewModel {
    private readonly repository = inject(DOCUMENT_REPOSITORY)

    private readonly _documents = signal<readonly DocumentRecord[]>([])
    private readonly _loading = signal(false)
    private readonly _error = signal<string | null>(null)
    private readonly _query = signal("")
    private readonly _status = signal<DocumentStatus | "all">("all")

    readonly documents = this._documents.asReadonly()
    readonly loading = this._loading.asReadonly()
    readonly error = this._error.asReadonly()
    readonly query = this._query.asReadonly()
    readonly status = this._status.asReadonly()

    readonly filteredDocuments = computed(() => {
        const term = this._query().trim().toLowerCase()
        const status = this._status()
        return this._documents().filter((document) => {
            const matchesTerm =
                !term ||
                document.title.toLowerCase().includes(term) ||
                document.owner.toLowerCase().includes(term)
            const matchesStatus = status === "all" || document.status === status
            return matchesTerm && matchesStatus
        })
    })

    readonly total = computed(() => this._documents().length)
    readonly publishedCount = computed(
        () => this._documents().filter((document) => document.status === "published").length,
    )

    load(): void {
        this._loading.set(true)
        this._error.set(null)
        this.repository.list().subscribe({
            next: (documents) => {
                this._documents.set(documents)
                this._loading.set(false)
            },
            error: (err: unknown) => {
                this._error.set(errorMessage(err, "Gagal memuat data dokumen."))
                this._loading.set(false)
            },
        })
    }

    create(input: CreateDocumentInput): void {
        this.repository.create(input).subscribe({
            next: (document) => {
                this._documents.update((documents) => [...documents, document])
                this._error.set(null)
            },
            error: (err: unknown) => this._error.set(errorMessage(err, "Gagal menambah dokumen.")),
        })
    }

    remove(id: string): void {
        this.repository.remove(id).subscribe({
            next: () =>
                this._documents.update((documents) =>
                    documents.filter((document) => document.id !== id),
                ),
            error: (err: unknown) => this._error.set(errorMessage(err, "Gagal menghapus dokumen.")),
        })
    }

    setQuery(value: string): void {
        this._query.set(value)
    }

    setStatus(value: DocumentStatus | "all"): void {
        this._status.set(value)
    }
}
