import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SoundService } from '../../../core/services/sound.service';
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent implements OnInit {
  private sound = inject(SoundService);
  private auth = inject(AuthService);
  private router = inject(Router);
  readonly error = signal(false);
  ngOnInit(): void {
    this.sound.music('control', 0.45);
  }
  readonly form = new FormGroup({
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.error.set(false);
    const password = this.form.controls.password.value;
    this.auth.login(password).subscribe({
      next: () => this.router.navigate(['/admin']),
      error: () => this.error.set(true),
    });
  }
}
