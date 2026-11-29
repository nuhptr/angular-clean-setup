import { DocumentRecord, DocumentStatus } from "@models/documents/document.entity"
import { DocumentDto } from "./document.dto"

const STATUSES: readonly DocumentStatus[] = ["draft", "published"]

function toStatus(value: string): DocumentStatus {
    return STATUSES.find((status) => status === value) ?? "draft"
}

export function toDocument(dto: DocumentDto): DocumentRecord {
    return {
        id: dto.id,
        title: dto.title,
        category: dto.category,
        owner: dto.owner,
        status: toStatus(dto.status),
        updatedAt: new Date(dto.updated_at),
    }
}
