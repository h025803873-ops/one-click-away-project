export interface Invite {
  id: string;
  coordinatorName: string;
  messageText: string;
  recipientLabel: string;
  durationSeconds: number;
  createdAt: string;
  opened: boolean;
}
export interface CreatedInvite {
  id: string;
  recipientLabel: string;
  durationSeconds: number;
}
