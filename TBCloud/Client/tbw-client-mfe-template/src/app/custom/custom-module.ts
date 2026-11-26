import { ModuleWithProviders, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskbuilderModule } from '@tb/core';
import { FormsModule } from '@angular/forms';
import { CustomTextComponent } from './custom-text/custom-text';
import { TbIconsModule } from '@tb/icons';

@NgModule({
  declarations: [CustomTextComponent],
  imports: [CommonModule, TaskbuilderModule, FormsModule, TbIconsModule.forRoot()],
  exports: [CustomTextComponent]
})
export class CustomModule {}
