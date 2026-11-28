import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

import { CreateDocumentInput, DocumentRecord } from './document.entity';

export interface DocumentRepository {
  list(): Observable<readonly DocumentRecord[]>;
  create(input: CreateDocumentInput): Observable<DocumentRecord>;
  remove(id: string): Observable<void>;
}

export const DOCUMENT_REPOSITORY = new InjectionToken<DocumentRepository>('DOCUMENT_REPOSITORY');
