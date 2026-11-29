import { Injectable } from "@angular/core"
import { map, Observable } from "rxjs"

import { jsonData } from "@core/json-data"
import { CreateDocumentInput, DocumentRecord } from "@models/documents/document.entity"
import { DocumentRepository } from "@models/documents/document.repository"
import { DocumentDto } from "./document.dto"
import { toDocument } from "./document.mapper"

/** Mock paling sederhana: baca public/data/documents.json, CRUD lokal. */
@Injectable()
export class HttpDocumentRepository implements DocumentRepository {
    private readonly source = jsonData<DocumentDto>("/data/documents.json")

    list(): Observable<readonly DocumentRecord[]> {
        return this.source.list().pipe(map((rows) => rows.map(toDocument)))
    }

    create(input: CreateDocumentInput): Observable<DocumentRecord> {
        const dto: Omit<DocumentDto, "id"> = {
            title: input.title,
            category: input.category,
            owner: input.owner,
            status: input.status,
            updated_at: new Date().toISOString().slice(0, 10),
        }
        return this.source.create(dto, "doc").pipe(map(toDocument))
    }

    remove(id: string): Observable<void> {
        return this.source.remove(id)
    }
}
