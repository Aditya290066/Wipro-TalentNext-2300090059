import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-student.component.html',
  styleUrl: './add-student.component.css'
})
export class AddStudentComponent {
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  readonly departments = [
    'Computer Science',
    'Information Tech',
    'Electronics',
    'Data Science',
    'Mechanical',
    'Civil'
  ];

  student: Student = {
    name: '',
    email: '',
    phone: '',
    department: '',
    marks: 0
  };

  submitting = false;
  errorMessage = '';

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.errorMessage = '';
    this.studentService.create(this.student).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/students']);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.submitting = false;
      }
    });
  }
}
