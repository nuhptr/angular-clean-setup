import { DatePipe } from "@angular/common"
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core"

import { DocumentRecord } from "@models/documents/document.entity"

@Component({
    selector: "app-document-list",
    imports: [DatePipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./document-list.html",
})
export class DocumentList {
    readonly documents = input<readonly DocumentRecord[]>([])
    readonly remove = output<DocumentRecord>()
}
