import { GameStage } from './game-stage.model';
import { FakeFile } from './fake-file.model';
import { LeakedCredential } from './leaked-credential.model';
import { TerminalLine } from './terminal-line.model';
import { SystemAlert } from './system-alert.model';
export interface GameSession {
  id: string;
  inviteId: string;
  stage: GameStage;
  startedAt: string;
  lockedAt: string | null;
  endedAt: string | null;
  durationSeconds: number;
  recoveryUnlocked: boolean;
  wrongAttempts: number;
  hintsUsed: number;
  files: FakeFile[];
  credentials: LeakedCredential[];
  terminalLines: TerminalLine[];
  systemAlerts: SystemAlert[];
}
