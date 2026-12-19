export interface Score {
  id: string;
  playerName: string;
  solveSeconds: number;
  filesLostPercent: number;
  hintsUsed: number;
  success: boolean;
  createdAt: string;
}
