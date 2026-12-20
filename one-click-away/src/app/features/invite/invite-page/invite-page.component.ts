import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Invite } from '../../../core/models/invite.model';
import { InvitesService } from '../../../core/services/invites.service';
import { GameStateService } from '../../../core/services/game-state.service';
import { FullscreenService } from '../../../core/services/fullscreen.service';
import { FileSizePipe } from '../../../shared/pipes/file-size.pipe';
import { DocumentViewerComponent } from '../document-viewer/document-viewer.component';
import { Router } from '@angular/router';
import { EscalationStageComponent } from '../escalation-stage/escalation-stage.component';
import { SoundService } from '../../../core/services/sound.service';
import { Title } from '@angular/platform-browser';
@Component({
  selector: 'app-invite-page',
  imports: [FileSizePipe, DocumentViewerComponent, EscalationStageComponent],
  templateUrl: './invite-page.component.html',
  styleUrl: './invite-page.component.scss'
})
export class InvitePageComponent implements OnInit {
  @Input() id = '';
  game = inject(GameStateService);
  private title = inject(Title);
  private invites = inject(InvitesService);
  private fullscreen = inject(FullscreenService);
  private router = inject(Router);
  private sound = inject(SoundService);
  invite = signal<Invite | null>(null);

  notFound = signal(false);
  // שם הקובץ מחולק לשניים, כדי שהסיומת .pdf תוצג נכון ליד שם בעברית
  readonly attachmentBase = 'לוח_מפגשים_פרקטיקום';
  readonly attachmentExt = '.pdf';
  readonly attachmentName = this.attachmentBase + this.attachmentExt;
  readonly attachmentSize = 284000;
  ngOnInit(): void {
    this.game.setStage('INVITE');
    this.sound.stopAll();
    this.title.setTitle(this.attachmentName); // בלשונית יופיע שם הקובץ
    this.invites.getPublic(this.id).subscribe((invite) => {
      if (invite) {
        this.invite.set(invite);
        this.game.setDuration(invite.durationSeconds);
        this.game.setDuration(invite.durationSeconds);
        this.game.setStage('DOCUMENT'); // נכנסים ישר למסמך
      } else {
        this.notFound.set(true);
      }
    });
  }
  openAttachment(): void {
    this.fullscreen.enter();
    this.game.setStage('DOCUMENT');
  }
  onEscalate(): void {
    this.game.setStage('ESCALATION');
  }
  onEscalationDone(): void {
    this.router.navigate(['/breach', this.id]);
  }
}



