export interface TerminalLine {
  id: string;
  atSecond: number;
  text: string;
  kind: 'normal' | 'warn';
  time?: string;
}