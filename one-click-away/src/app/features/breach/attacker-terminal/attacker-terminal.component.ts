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

  ngOnChanges(changes: SimpleChanges): void {
    // שורה חדשה -> גוללים לתחתית (לשורה האחרונה)
    if (changes['lines']) {
      setTimeout(() => this.scrollToBottom());
    }
    // סומנה שורת רמז -> גוללים אליה כדי שתיראה
    const hl = changes['highlightedId'];
    if (hl && hl.currentValue) {
      setTimeout(() => this.scrollToHighlighted());
    }
  }

  private get body(): HTMLElement | null {
    return this.host.nativeElement.querySelector('.body');
  }

  private scrollToBottom(): void {
    const body = this.body;
    if (body) body.scrollTop = body.scrollHeight;
  }

  // גולל בתוך גוף הטרמינל בלבד (לא את כל העמוד), כך שאף פעם לא נשאר ריק
  scrollToHighlighted(): void {
    const body = this.body;
    const target = this.host.nativeElement.querySelector('.highlighted') as HTMLElement | null;
    if (!body || !target) {
      this.scrollToBottom();
      return;
    }
    const br = body.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    body.scrollTop += (tr.top - br.top) - (body.clientHeight - target.clientHeight) / 2;
  }
}