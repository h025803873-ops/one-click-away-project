import {
  Directive,
  EventEmitter,
  HostBinding,
  HostListener,
  Input,
  OnDestroy,
  Output,
} from '@angular/core';
@Directive({
  selector: '[appLongPress]'
})
export class LongPressDirective {
  @Input() longPressDuration = 1200;
  @Output() longPressed = new EventEmitter<void>();
  @HostBinding('class.pressing') pressing = false;
  private timeoutId?: ReturnType<typeof setTimeout>;
  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Shift' && !event.repeat) {
      this.startPress();
    }
  }
  @HostListener('document:keyup', ['$event'])
  onKeyUp(event: KeyboardEvent): void {
    if (event.key === 'Shift') {
      this.cancelPress();
    }
  }

  @HostListener('pointerdown')
  onPointerDown(): void {
    this.startPress();
  }

  @HostListener('pointerup')
  @HostListener('pointerleave')
  onPointerUp(): void {
    this.cancelPress();
  }

  ngOnDestroy(): void {
    this.cancelPress();
  }

  private startPress(): void {
    this.cancelPress();
    this.pressing = true;
        this.timeoutId = setTimeout(() => {
                this.pressing = false;
      this.timeoutId = undefined;
      this.longPressed.emit();
    }, this.longPressDuration);
  }
    private cancelPress(): void {
    clearTimeout(this.timeoutId);
    this.timeoutId = undefined;
    this.pressing = false;
  }
}
