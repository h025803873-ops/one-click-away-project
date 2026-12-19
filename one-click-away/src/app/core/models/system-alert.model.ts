export interface SystemAlert {
  id: string;
  atSecond: number;
  title: string;
  text: string;
  highlightLineId?: string;
}