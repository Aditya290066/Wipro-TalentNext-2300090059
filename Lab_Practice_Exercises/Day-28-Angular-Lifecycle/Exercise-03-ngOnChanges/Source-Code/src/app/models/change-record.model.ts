export interface Student {
  id: number;
  rollNumber: string;
  name: string;
  department: string;
  baseMarks: number;
}

export interface ChangeRecord {
  seq: number;
  property: string;
  previousValue: string;
  currentValue: string;
  firstChange: boolean;
  time: string;
}
