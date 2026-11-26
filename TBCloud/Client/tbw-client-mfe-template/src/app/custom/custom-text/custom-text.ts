import {
    Component,
    Input,
    OnChanges,
    OnInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Injector,
    ElementRef,
    ContentChild,
    HostBinding,
    ViewChild,
    Optional
} from '@angular/core';
import { ControlComponent, DiagnosticItem, provideAsControl } from '@tb/core';
import { AggregatorService } from '@tb/core';
import { TbInsideBodyEditDirective } from '@tb/core';
import { FormMode } from '@tb/core';
import { ControlTemplateComponent } from '@tb/core';
import { FontGlyphsPickerComponent } from '@tb/core';

@Component({
    selector: 'custom-text',
    templateUrl: './custom-text.html',
    styleUrls: ['./custom-text.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [...provideAsControl(CustomTextComponent)],
    standalone: false
})
export class CustomTextComponent extends ControlComponent<any> implements OnChanges, OnInit {
    @Input() multiline: boolean = false;
    @Input() password = false;
    @Input() disabled = false;
    @Input() fontName: string = "";
    @ViewChild('glyphWindow', { static: true }) private glyphWindow!:  FontGlyphsPickerComponent ;
    public fontClass: string = "";

    private _clear = false;
    @Input()
    public set clear(val: boolean) {
        this._clear = val;
        if (val) {
            this.updateModelWithValue('');
            this.eventData.sync(this.cmpId);
        }
    }
    public get clear(): boolean {
        return this._clear;
    }

    @ViewChild('textarea', { static: false }) textarea!: ElementRef;

    /** @override */ override getLocalizationName(): string {
        return 'CustomTextComponent';
    }

    @HostBinding('class.normal') get normal() {
        return !this.multiline && ((this.model && this.model.visible) || (!this.model && !this.hide));
    }

    constructor(
        public override aggregatorService: AggregatorService,
        public override changeDetectorRef: ChangeDetectorRef,
        injector: Injector,
        element: ElementRef,
        @Optional() public override insideBodyEditDirective: TbInsideBodyEditDirective
    ) {
        super(aggregatorService, changeDetectorRef, injector, element);
    }

    /**@override */ public override onValidate(): { result: boolean; diagnostic: DiagnosticItem } {
        const valid = !(
            this.controlStyleProp.NotEmpty &&
            this.eventData?.model?.FormMode?.value !== FormMode.FIND &&
            this.value === ''
        );
        return valid
            ? { result: true, diagnostic: { level: 'TRACE', message: '' } }
            : { result: false, diagnostic: { level: 'ERROR', message: this._TB('Empty value not allowed') } };
    }

    /** @override */ override ngOnInit() {
        super.ngOnInit();
        this.standardBlur = true;
        this.eventData?.model$.subscribe((args: any) => {
          args.formattingRules?.forEach((rule: any) => {
            if (rule.componentId === this.cmpId && rule.key === 'fontDataSource') {
                this.fontName = args[rule.dataSource].value;
                this.fontClass = this.fontName.split('.')[0]; // Extract the font name without the extension.
            }
          });
        });
      }

    /** @override */ override ngAfterViewInit() {
        super.ngAfterViewInit();
        this.changeDetectorRef.markForCheck();
    }

    public textareaHeight(): string {
        if (this.insideBodyEditDirective)
            return this.insideBodyEditDirective?.bodyEditService?.rowHeight > 70
                ? this.insideBodyEditDirective?.bodyEditService?.rowHeight + 'px'
                : '70px';
        else return 'auto';
    }

    public textareaWidth(controlTemplate: ControlTemplateComponent): string {
        if (this.insideBodyEditDirective) {
            return controlTemplate.elRef.nativeElement.offsetWidth - 4 + 'px';
        } else return 'auto';
    }

    getType() {
        //issue #1733: pcarpinacci -> Gestione campo password che evita di essere salvata dal Browser e riproposta
        return this.password ? 'password' : 'text';
    }

     showFontGlyphsPicker() {
        this.glyphWindow.showWindow = true;
        this.glyphWindow.fontName = this.fontName;
    }
}
