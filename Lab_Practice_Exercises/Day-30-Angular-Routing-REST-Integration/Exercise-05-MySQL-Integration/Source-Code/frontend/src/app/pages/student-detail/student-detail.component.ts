import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-detail.component.html',
  styleUrl: './student-detail.component.css'
})
export class StudentDetailComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly studentService = inject(StudentService);
  private paramSub?: Subscription;

  studentId: number | null = null;
  student: Student | null = null;
  loading = false;
  errorMessage = '';
  deleting = false;

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const rawId = params.get('id');
      const parsed = rawId ? Number(rawId) : NaN;
      if (!Number.isInteger(parsed) || parsed <= 0) {
        this.student = null;
        this.studentId = null;
        this.errorMessage = `Invalid student ID parameter: "${rawId}".`;
        return;
      }
      this.studentId = parsed;
      this.loadStudent(parsed);
    });
  }

  ngOnDestroy(): void {
    this.paramSub?.unsubscribe();
  }

  loadStudent(id: number): void {
    this.loading = true;
    this.errorMessage = '';
    this.student = null;
    this.studentService.getById(id).subscribe({
      next: (data) => {
        this.student = data;
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  deleteStudent(): void {
    if (!this.student?.id) {
      return;
    }
    if (!window.confirm(`Delete "${this.student.name}" permanently from MySQL?`)) {
      return;
    }
    this.deleting = true;
    this.studentService.delete(this.student.id).subscribe({
      next: () => {
        this.router.navigate(['/students']);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.deleting = false;
      }
    });
  }
}
