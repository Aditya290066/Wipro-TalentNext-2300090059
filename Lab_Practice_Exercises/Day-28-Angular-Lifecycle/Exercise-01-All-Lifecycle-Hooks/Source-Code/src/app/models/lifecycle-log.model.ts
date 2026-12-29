export interface LifecycleLogEntry {
  seq: number;
  hook: string;
  phase: 'Creation' | 'Change Detection' | 'Destruction';
  message: string;
  time: string;
}
