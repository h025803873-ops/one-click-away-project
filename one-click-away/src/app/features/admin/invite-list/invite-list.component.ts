import { Component, Input, signal } from '@angular/core';
import { CreatedInvite } from '../../../core/models/invite.model';

@Component({
  selector: 'app-invite-list',
  standalone: true,
  imports: [],
  templateUrl: './invite-list.component.html',
  styleUrl: './invite-list.component.scss',
})
export class InviteListComponent {
  @Input() invites: CreatedInvite[] = [];

  readonly copiedId = signal<string | null>(null);

  private readonly origin = window.location.origin;

  linkFor(id: string): string {
    return `${this.origin}/invite/${id}`;
  }

  copy(id: string): void {
    navigator.clipboard.writeText(this.linkFor(id));
    this.copiedId.set(id);
    setTimeout(() => this.copiedId.set(null), 1500);
  }
}