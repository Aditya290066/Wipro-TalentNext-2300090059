export interface Student {
  id?: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  marks: number;
  formType: 'template-driven' | 'reactive';
  createdAt?: string;
}

export interface ApiErrorBody {
  status?: number;
  message?: string;
  fieldErrors?: Record<string, string>;
}
