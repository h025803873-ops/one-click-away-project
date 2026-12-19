import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-name-form',
  imports: [ReactiveFormsModule],
  templateUrl: './name-form.component.html',
  styleUrl: './name-form.component.scss',
})
export class NameFormComponent {
  @Input() saved = false;
  @Output() nameSaved = new EventEmitter<string>();

  form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern(/^[\u0590-\u05FFa-zA-Z0-9][\u0590-\u05FFa-zA-Z0-9 _-]*$/),
      ],
    }),
  });

  get nameControl(): FormControl<string> {
    return this.form.controls.name;
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saved) return;
    this.nameSaved.emit(this.nameControl.value.trim());
  }
}