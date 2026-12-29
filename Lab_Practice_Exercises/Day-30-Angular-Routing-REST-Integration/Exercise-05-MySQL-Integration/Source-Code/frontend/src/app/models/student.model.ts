export interface Student {
  id?: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  marks: number;
  createdAt?: string;
}

export interface ApiErrorBody {
  timestamp?: string;
  status?: number;
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string>;
}
