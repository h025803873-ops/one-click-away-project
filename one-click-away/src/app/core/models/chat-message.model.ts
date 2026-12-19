import { ToolCall } from './tool-call.model';

export interface ChatMessage {
  id: string;
  from: 'guide' | 'player';
  text: string;
  toolCalls: ToolCall[];
  createdAt: string;
}
