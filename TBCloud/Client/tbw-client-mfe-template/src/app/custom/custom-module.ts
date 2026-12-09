import { inject, ModuleWithProviders, NgModule, provideAppInitializer } from '@angular/core';
import { CommonModule } from '@angular/common';
import { canActivateGeneric, TaskbuilderModule } from '@tb/core';
import { FormsModule } from '@angular/forms';
import { CustomTextComponent } from './custom-text/custom-text';
import { TbIconsModule } from '@tb/icons';
import { CustomService } from './custom-service';
import { CustomDirective } from './custom-directive';

@NgModule({
  declarations: [
    CustomTextComponent,
    CustomDirective
  ],
  imports: [
    CommonModule,
    TaskbuilderModule,
    FormsModule,
    TbIconsModule.forRoot(),
  ],
  exports: [
    CustomTextComponent, CustomDirective
  ],
  providers: [
    CustomService
  ]
})
export class CustomModule { }
