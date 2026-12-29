import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private readonly studentService = inject(StudentService);

  totalStudents: number | null = null;
  averageMarks: number | null = null;
  departmentCount: number | null = null;
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadSummary();
  }

  loadSummary(): void {
    this.loading = true;
    this.errorMessage = '';
    this.studentService.getAll().subscribe({
      next: (students) => {
        this.totalStudents = students.length;
        this.averageMarks = students.length
          ? Math.round((students.reduce((sum, s) => sum + s.marks, 0) / students.length) * 10) / 10
          : 0;
        this.departmentCount = new Set(students.map((s) => s.department)).size;
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }
}
