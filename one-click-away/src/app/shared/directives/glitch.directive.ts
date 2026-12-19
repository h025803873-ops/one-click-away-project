import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appGlitch]',
  standalone: true,

})
export class GlitchDirective {
  @Input('appGlitch') active = false;
  private readonly reducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  @HostBinding('class.glitching')
  get glitching(): boolean {
    return this.active && !this.reducedMotion;
  }

}
