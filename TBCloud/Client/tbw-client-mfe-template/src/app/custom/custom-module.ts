import { inject, ModuleWithProviders, NgModule, provideAppInitializer } from '@angular/core';
import { CommonModule } from '@angular/common';
import { canActivateGeneric, TaskbuilderModule } from '@tb/core';
import { FormsModule } from '@angular/forms';
import { CustomTextComponent } from './custom-text/custom-text';
import { TbIconsModule } from '@tb/icons';
import { CustomService } from './custom-service';
import { CustomDirective } from './custom-directive';
import { CustomComponent } from './custom-component/custom-component';

@NgModule({
  declarations: [
    CustomTextComponent,
    CustomDirective,
    CustomComponent
  ],
  imports: [
    CommonModule,
    TaskbuilderModule,
    FormsModule,
    TbIconsModule.forRoot(),
  ],
  exports: [
    CustomTextComponent, CustomDirective, CustomComponent
  ],
  providers: [
    CustomService
  ]
})
export class CustomModule {
  // This is here to instantiate CustomService without having to inject it manually
  constructor(customService: CustomService) {
    console.log("CustomService", customService)
  }
}
