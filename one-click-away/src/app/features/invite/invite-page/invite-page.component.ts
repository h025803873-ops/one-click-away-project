import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Invite } from '../../../core/models/invite.model';
import { InvitesService } from '../../../core/services/invites.service';
import { GameStateService } from '../../../core/services/game-state.service';
import { DocumentViewerComponent } from '../document-viewer/document-viewer.component';
import { Router } from '@angular/router';
import { EscalationStageComponent } from '../escalation-stage/escalation-stage.component';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-invite-page',
  imports: [DocumentViewerComponent, EscalationStageComponent],
  templateUrl: './invite-page.component.html',
  styleUrl: './invite-page.component.scss'
})
export class InvitePageComponent implements OnInit {
  @Input() id = '';
  game = inject(GameStateService);
  private invites = inject(InvitesService);
  private router = inject(Router);
  private sound = inject(SoundService);
  private title = inject(Title);
  invite = signal<Invite | null>(null);

  notFound = signal(false);
  loading = signal(true);

  readonly attachmentBase = 'הגשת_מועמדות';
  readonly attachmentExt = '.pdf';
  readonly attachmentName = this.attachmentBase + this.attachmentExt;

  ngOnInit(): void {
    this.game.setStage('INVITE');
    this.sound.stopAll();
    this.title.setTitle(this.attachmentName);
    this.invites.getPublic(this.id).subscribe((invite) => {
      this.loading.set(false);
      if (invite) {
        this.invite.set(invite);
        this.game.setDuration(invite.durationSeconds);
        this.game.setStage('DOCUMENT'); // נכנסים ישר למסמך
      } else {
        this.notFound.set(true);
      }
    });
  }

  onEscalate(): void {
    this.game.setStage('ESCALATION');
  }

  onEscalationDone(): void {
    this.router.navigate(['/breach', this.id]);
  }
}