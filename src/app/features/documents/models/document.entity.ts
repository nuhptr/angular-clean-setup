/** Model murni feature dokumen. */
export type DocumentStatus = "draft" | "published"

export interface DocumentRecord {
    readonly id: string
    readonly title: string
    readonly category: string
    readonly owner: string
    readonly status: DocumentStatus
    readonly updatedAt: Date
}

export interface CreateDocumentInput {
    readonly title: string
    readonly category: string
    readonly owner: string
    readonly status: DocumentStatus
}
