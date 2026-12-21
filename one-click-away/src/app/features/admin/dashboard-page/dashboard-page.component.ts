import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { InviteFormComponent } from '../invite-form/invite-form.component';
import { InviteListComponent } from '../invite-list/invite-list.component';
import { CreatedInvite } from '../../../core/models/invite.model';
import { InvitesService } from '../../../core/services/invites.service';
import { SoundService } from '../../../core/services/sound.service';
@Component({
  selector: 'app-dashboard-page',
  imports: [InviteFormComponent, InviteListComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private sound = inject(SoundService);
  private invitesService = inject(InvitesService);
  readonly invites = signal<CreatedInvite[]>([]);
  onCreated(invite: CreatedInvite): void {
    this.invites.update((list) => [invite, ...list]);
  }
  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
  ngOnInit(): void {
    this.sound.music('control', 0.45);
    // טוענים את ההזמנות ששמורות בשרת, כך שלא ייעלמו ברענון
    this.invitesService.getAll().subscribe((list) => this.invites.set(list));
  }
}