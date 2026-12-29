import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  private readonly studentService = inject(StudentService);

  students: Student[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  deletingId: number | null = null;

  ngOnInit(): void {
    this.fetchStudents();
  }

  fetchStudents(): void {
    this.loading = true;
    this.errorMessage = '';
    this.studentService.getAll().subscribe({
      next: (data) => {
        this.students = data;
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  deleteStudent(student: Student): void {
    if (!student.id) {
      return;
    }
    const confirmed = window.confirm(`Delete student "${student.name}" (ID #${student.id}) from MySQL?`);
    if (!confirmed) {
      return;
    }
    this.deletingId = student.id;
    this.errorMessage = '';
    this.successMessage = '';
    this.studentService.delete(student.id).subscribe({
      next: () => {
        this.students = this.students.filter((s) => s.id !== student.id);
        this.successMessage = `Deleted student "${student.name}" successfully.`;
        this.deletingId = null;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.deletingId = null;
      }
    });
  }
}
