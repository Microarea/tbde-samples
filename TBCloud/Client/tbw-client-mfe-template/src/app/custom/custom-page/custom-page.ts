import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { AggregatorService, ComponentInfoService, DocumentService, DynamicComponent } from '@tb/core';

@Component({
    selector: 'app-custom-page',
    styleUrl: './custom-page.scss',
    templateUrl: './custom-page.html',
})
export class CustomPage extends DynamicComponent {
    constructor(
        aggregatorService: AggregatorService,
        changeDetectorRef: ChangeDetectorRef,
        ciService: ComponentInfoService,
        documentService: DocumentService
    ) {
        super(aggregatorService, changeDetectorRef, ciService);
        this.setDocument(documentService);
        this.title = this._TB('CustomPage');
    }
}
