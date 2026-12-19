import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject,
  signal,
} from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-recovery-dialog',
  imports: [ReactiveFormsModule],
  templateUrl: './recovery-dialog.component.html',
  styleUrl: './recovery-dialog.component.scss'
})
export class RecoveryDialogComponent {
  @Input() wrongAttempts = 0;
  @Input() solved = false;
  @Output() codeSubmitted = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();
  shaking = signal(false);
  private host = inject(ElementRef);
  form = new FormGroup({
    digits: new FormArray(
      Array.from(
        { length: 4 },
        () => new FormControl('', {
          nonNullable: true,
          validators: [Validators.required, Validators.pattern(/^\d$/)],
        })
      )
    ),
  });
  get digits(): FormArray<FormControl<string>> {
    return this.form.controls.digits;
  }
  ngAfterViewInit(): void {
    this.focusDigit(0);
  }
  ngOnChanges(changes: SimpleChanges): void {
    const attempts = changes['wrongAttempts'];
    if (attempts && !attempts.firstChange) {
            this.digits.reset();
      this.focusDigit(0);
      this.shake();
    }
  }
    onDigitInput(index: number): void {
    const control = this.digits.at(index);
        if (!/^\d$/.test(control.value)) {
      control.setValue('');
      return;
    }
        if (index < 3) {
      this.focusDigit(index + 1);
    }
  }
    onBackspace(index: number): void {
    if (!this.digits.at(index).value && index > 0) {
      this.focusDigit(index - 1);
    }
  }
    submit(): void {
    if (this.form.invalid || this.solved) return;
        this.codeSubmitted.emit(this.digits.value.join(''));
  }
    cancel(): void {
    this.cancelled.emit();
  }
    private focusDigit(index: number): void {
    const inputs = this.host.nativeElement.querySelectorAll('input.digit');
    inputs[index]?.focus();
  }
    private shake(): void {
    this.shaking.set(true);
    setTimeout(() => this.shaking.set(false), 400);
  }
}

