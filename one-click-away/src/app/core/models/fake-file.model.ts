export interface FakeFile {
  id: string;
  path: string;
  type: string;
  sizeBytes: number;
  status: 'ok' | 'encrypted' | 'deleted';
}