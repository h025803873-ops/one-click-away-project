import { Component, Input } from '@angular/core';
import { LeakedCredential } from '../../../core/models/leaked-credential.model';
@Component({
  selector: 'app-passwords-panel',
  imports: [],
  templateUrl: './passwords-panel.component.html',
  styleUrl: './passwords-panel.component.scss'
})
export class PasswordsPanelComponent {
  @Input({ required: true }) credentials: LeakedCredential[] = [];

  get allExposed(): boolean {
    return this.credentials.length > 0 && this.credentials.every((c) => c.exposed);
  }
}
