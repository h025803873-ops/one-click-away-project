import { Component, ElementRef, Input, inject, signal } from '@angular/core';
import { TerminalLine } from '../../../core/models/terminal-line.model';

@Component({
  selector: 'app-attacker-terminal',
  imports: [],
  templateUrl: './attacker-terminal.component.html',
  styleUrl: './attacker-terminal.component.scss'
})
export class AttackerTerminalComponent {
  @Input({ required: true }) lines!: TerminalLine[];
  @Input() highlightedId: string | null = null;
  paused = signal(false);
  private frozenLines: TerminalLine[] = [];
  private host = inject(ElementRef);
  get visibleLines(): TerminalLine[] {
    return this.paused() ? this.frozenLines : this.lines;
  }
  pause(): void {
    this.frozenLines = this.lines;
    this.paused.set(true);
  }
  resume(): void {
    this.paused.set(false);
  }
  scrollToHighlighted(): void {
    const target = this.host.nativeElement.querySelector('.highlighted') ?? this.host.nativeElement;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

