import { Injectable } from "@angular/core";
import { AggregatorService, ComponentInfoService, untilDestroy } from "@tb/core";
import { WindowService } from "@progress/kendo-angular-dialog"
import { filter } from "rxjs";
import { CustomComponent } from "./custom-component/custom-component";

@Injectable()
export class CustomService {
    constructor(
        private aggregatorService: AggregatorService,
        private windowService: WindowService,
        private ciService: ComponentInfoService
    ) {
        aggregatorService.webSocketService.message$.pipe(untilDestroy(this), filter(x => {
            //@ts-ignore bad types??
            return x.args?.cmd === "ID_CUSTOM_ACTION"
        })).subscribe(x => {
            console.log(x)
            this.windowService.open({
                title: "Custom Pupup",
                content: CustomComponent,
                //@ts-ignore
                appendTo: this.aggregatorService.webSocketService.ciService.frameRef,
                keepContent: true,
            });
        })
    }
}