export interface Student {
  id?: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  marks: number;
  status: 'Active' | 'Inactive';
  createdAt?: string;
}

export interface ApiErrorBody {
  status?: number;
  message?: string;
  fieldErrors?: Record<string, string>;
}
