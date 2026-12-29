import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { API_BASE_URL } from '../config/api.config';
import { ApiErrorBody, Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly http = inject(HttpClient);
  readonly apiUrl = API_BASE_URL;

  getAll(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl).pipe(catchError((err) => this.handleError(err)));
  }

  search(keyword: string): Observable<Student[]> {
    const params = new HttpParams().set('keyword', keyword.trim());
    return this.http.get<Student[]>(`${this.apiUrl}/search`, { params }).pipe(catchError((err) => this.handleError(err)));
  }

  create(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student).pipe(catchError((err) => this.handleError(err)));
  }

  update(id: number, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}/${id}`, student).pipe(catchError((err) => this.handleError(err)));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError((err) => this.handleError(err)));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    if (error.status === 0) {
      return throwError(() => new Error(
        `Backend unreachable at ${this.apiUrl}. Start Spring Boot and confirm CORS allows http://localhost:4200.`
      ));
    }
    const body = error.error as ApiErrorBody | null;
    if (body?.message) {
      const details = body.fieldErrors
        ? ' (' + Object.entries(body.fieldErrors).map(([k, v]) => `${k}: ${v}`).join('; ') + ')'
        : '';
      return throwError(() => new Error(`${body.message}${details}`));
    }
    return throwError(() => new Error(`HTTP ${error.status}: ${error.statusText || 'Request failed'}`));
  }
}
