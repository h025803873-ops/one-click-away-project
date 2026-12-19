import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InvitesService } from '../../../core/services/invites.service';
import { CreatedInvite } from '../../../core/models/invite.model';


@Component({
  selector: 'app-invite-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './invite-form.component.html',
  styleUrl: './invite-form.component.scss'
})
export class InviteFormComponent {
  private invites = inject(InvitesService);
  @Output() created = new EventEmitter<CreatedInvite>();
  readonly saving = signal(false);
  readonly form = new FormGroup({
    recipientLabel: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    durationSeconds: new FormControl(59, { nonNullable: true, validators: [Validators.required, Validators.min(10), Validators.max(300)] }),
  });
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const { recipientLabel, durationSeconds } = this.form.getRawValue();
        this.invites.createInvite(recipientLabel, durationSeconds).subscribe({
                next: (invite) => {
        this.created.emit(invite);
        this.form.reset({ recipientLabel: '', durationSeconds: 59 });
        this.saving.set(false);
      },
            error: () => this.saving.set(false),
    });
  }
}


