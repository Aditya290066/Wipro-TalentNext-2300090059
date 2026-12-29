import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_BASE_URL } from '../config/api.config';
import { ApiErrorBody, Student } from '../models/student.model';

export interface ParsedApiError {
  message: string;
  fieldErrors: Record<string, string>;
}

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private readonly http = inject(HttpClient);
  readonly apiUrl = API_BASE_URL;

  getAll(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl).pipe(catchError((e) => this.handle(e)));
  }

  create(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student).pipe(catchError((e) => this.handle(e)));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError((e) => this.handle(e)));
  }

  private handle(error: HttpErrorResponse): Observable<never> {
    if (error.status === 0) {
      return throwError(() => ({
        message: `Backend unreachable at ${this.apiUrl}. Start Spring Boot and check CORS.`,
        fieldErrors: {}
      } as ParsedApiError));
    }
    const body = error.error as ApiErrorBody | null;
    return throwError(() => ({
      message: body?.message || `HTTP ${error.status}: ${error.statusText || 'Request failed'}`,
      fieldErrors: body?.fieldErrors || {}
    } as ParsedApiError));
  }
}
