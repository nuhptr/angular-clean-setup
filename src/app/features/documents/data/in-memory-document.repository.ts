import { Injectable } from "@angular/core"
import { Observable, of } from "rxjs"

import { CreateDocumentInput, DocumentRecord } from "../models/document.entity"
import { DocumentRepository } from "../models/document.repository"
import { DocumentDto } from "./document.dto"
import { toDocument } from "./document.mapper"

@Injectable()
export class InMemoryDocumentRepository implements DocumentRepository {
    private readonly records: DocumentDto[] = [
        {
            id: "doc-1",
            title: "Pedoman onboarding",
            category: "HR",
            owner: "Rina Kartika",
            status: "published",
            updated_at: "2026-11-10",
        },
        {
            id: "doc-2",
            title: "Kebijakan akses data",
            category: "Security",
            owner: "Sinta Dewi",
            status: "draft",
            updated_at: "2026-11-18",
        },
        {
            id: "doc-3",
            title: "SOP pengajuan cuti",
            category: "HR",
            owner: "Bagas Pratama",
            status: "published",
            updated_at: "2026-11-21",
        },
    ]

    private sequence = 4

    list(): Observable<readonly DocumentRecord[]> {
        return of(this.records.map(toDocument))
    }

    create(input: CreateDocumentInput): Observable<DocumentRecord> {
        const dto: DocumentDto = {
            id: `doc-${this.sequence++}`,
            title: input.title,
            category: input.category,
            owner: input.owner,
            status: input.status,
            updated_at: new Date().toISOString().slice(0, 10),
        }
        this.records.push(dto)
        return of(toDocument(dto))
    }

    remove(id: string): Observable<void> {
        const index = this.records.findIndex((record) => record.id === id)
        if (index >= 0) {
            this.records.splice(index, 1)
        }
        return of(undefined)
    }
}
