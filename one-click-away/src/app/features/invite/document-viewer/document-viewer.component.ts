import { Component, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { GlitchDirective } from '../../../shared/directives/glitch.directive';
import { SoundService } from '../../../core/services/sound.service';
import { FullscreenService } from '../../../core/services/fullscreen.service';


@Component({
  selector: 'app-document-viewer',
  standalone: true,
  imports: [DatePipe, GlitchDirective],
  templateUrl: './document-viewer.component.html',
  styleUrl: './document-viewer.component.scss',
})
export class DocumentViewerComponent implements OnInit, OnDestroy {
  private sound = inject(SoundService);
  private fullscreen = inject(FullscreenService);
  @Input() fileName = 'מסמך.pdf';

  @Output() escalate = new EventEmitter<void>();

  readonly modifiedAt = new Date();
  readonly glitching = signal(false);
  private enteredFullscreen = false;

  // לחיצה/מקש ראשונים על המסמך -> כניסה למסך מלא (חייב מחווה של המשתמש)
  @HostListener('click')
  @HostListener('document:keydown')
  onFirstInteraction(): void {
    if (this.enteredFullscreen) return;
    this.enteredFullscreen = true;
    this.fullscreen.enter();
  }

  private glitchTimerId: ReturnType<typeof setTimeout> | null = null;
  private escalateTimerId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.glitchTimerId = setTimeout(() => {
      this.glitching.set(true);
      this.sound.play('glitch');
    }, 2500);
    this.escalateTimerId = setTimeout(() => this.escalate.emit(), 4000);
  }

  ngOnDestroy(): void {
    if (this.glitchTimerId !== null) {
      clearTimeout(this.glitchTimerId);
    }
    if (this.escalateTimerId !== null) {
      clearTimeout(this.escalateTimerId);
    }
  }
}