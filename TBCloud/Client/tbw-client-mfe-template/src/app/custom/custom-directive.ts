import { Directive, input } from '@angular/core';
import { ToolbarTopButtonComponent, WindowComponent } from '@tb/core';

/**
 * This directive, when applied to a ToolbarTopButtonComponent, makes it open a WindowComponent passed as the input
 * The vendor can then put any custom content they desire inside the WindowComponent
 */
@Directive({
  selector: '[custom]',
  standalone: false
})
export class CustomDirective {
  public customWindow = input<WindowComponent>()
  constructor(private comp: ToolbarTopButtonComponent) {
    console.log(comp)
    comp.click = this.onClick.bind(this)
  }

  private onClick() {
    this.customWindow()?.openWindow()
    return true
  }
}
