import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

interface StudentRecord {
  name: string;
  email: string;
  phone: string;
  department: string;
  marks: number | null;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  readonly departments = [
    'Computer Science',
    'Information Tech',
    'Electronics',
    'Data Science',
    'Mechanical'
  ];

  student: StudentRecord = {
    name: '',
    email: '',
    phone: '',
    department: '',
    marks: null
  };

  submissions: StudentRecord[] = [];
  successMessage = '';

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.submissions.unshift({ ...this.student });
    this.successMessage = `Registered "${this.student.name}" using Template-Driven Form.`;
    form.resetForm({ name: '', email: '', phone: '', department: '', marks: null });
  }

  onReset(form: NgForm): void {
    this.successMessage = '';
    form.resetForm({ name: '', email: '', phone: '', department: '', marks: null });
  }
}
