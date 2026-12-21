import { Component, ElementRef, Input, OnChanges, SimpleChanges, inject } from '@angular/core';
import { TerminalLine } from '../../../core/models/terminal-line.model';

const NUMBER_WORDS = ['ZERO', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE'];

@Component({
  selector: 'app-attacker-terminal',
  imports: [],
  templateUrl: './attacker-terminal.component.html',
  styleUrl: './attacker-terminal.component.scss'
})
export class AttackerTerminalComponent implements OnChanges {
  @Input({ required: true }) lines!: TerminalLine[];
  @Input() highlightedId: string | null = null;
  @Input() revealNumbers = false;
  private host = inject(ElementRef);

  // מפרק שורה לחלקים, ומסמן את המילים שהן מספרים באנגלית
  splitNumbers(text: string): { text: string; isNumber: boolean }[] {
    return text
      .split(/\b(ZERO|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE)\b/)
      .filter((part) => part !== '')
      .map((part) => ({ text: part, isNumber: NUMBER_WORDS.includes(part) }));
  }

  // כשמסמנים שורה חדשה, גוללים אליה אוטומטית כדי שהרמז ייראה
  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['highlightedId'];
    if (change && change.currentValue) {
      setTimeout(() => this.scrollToHighlighted());
    }
  }

  scrollToHighlighted(): void {
    const target = this.host.nativeElement.querySelector('.highlighted') ?? this.host.nativeElement;
    target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}