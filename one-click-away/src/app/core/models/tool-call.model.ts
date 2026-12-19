export interface ToolCall {
  name: string;
  label: string;
  status: 'running' | 'success' | 'failed';
}
