import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Student } from './models/student.model';
import { ParsedApiError, StudentApiService } from './services/student-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private readonly api = inject(StudentApiService);
  private readonly fb = inject(FormBuilder);

  readonly apiUrl = this.api.apiUrl;
  readonly departments = [
    'Computer Science',
    'Information Tech',
    'Electronics',
    'Data Science',
    'Mechanical',
    'Civil'
  ];

  activeTab: 'template-driven' | 'reactive' = 'template-driven';

  // Template-driven model
  tdModel: Student = {
    name: '',
    email: '',
    phone: '',
    department: '',
    marks: 0,
    formType: 'template-driven'
  };

  // Reactive form group
  readonly reactiveForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    department: ['', [Validators.required]],
    marks: [null, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  students: Student[] = [];
  loading = false;
  submitting = false;
  successMessage = '';
  errorMessage = '';
  serverFieldErrors: Record<string, string> = {};

  ngOnInit(): void {
    this.loadStudents();
  }

  switchTab(tab: 'template-driven' | 'reactive'): void {
    this.activeTab = tab;
    this.errorMessage = '';
    this.successMessage = '';
    this.serverFieldErrors = {};
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';
    this.api.getAll().subscribe({
      next: (rows) => {
        this.students = rows;
        this.loading = false;
      },
      error: (err: ParsedApiError) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  rxControl(name: string): AbstractControl {
    return this.reactiveForm.get(name)!;
  }

  rxError(name: string, key: string): boolean {
    const c = this.rxControl(name);
    return c.hasError(key) && (c.touched || c.dirty);
  }

  submitTemplateDriven(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.saveStudent({ ...this.tdModel, formType: 'template-driven' }, () => {
      form.resetForm({ name: '', email: '', phone: '', department: '', marks: 0 });
    });
  }

  submitReactive(): void {
    if (this.reactiveForm.invalid) {
      this.reactiveForm.markAllAsTouched();
      return;
    }
    const value = this.reactiveForm.getRawValue();
    this.saveStudent({ ...value, formType: 'reactive' }, () => {
      this.reactiveForm.reset();
    });
  }

  private saveStudent(payload: Student, onReset: () => void): void {
    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.serverFieldErrors = {};
    this.api.create(payload).subscribe({
      next: (saved) => {
        this.students = [saved, ...this.students];
        this.successMessage = `Saved "${saved.name}" (#${saved.id}) to MySQL via ${saved.formType} form.`;
        onReset();
        this.submitting = false;
      },
      error: (err: ParsedApiError) => {
        this.errorMessage = err.message;
        this.serverFieldErrors = err.fieldErrors;
        this.submitting = false;
      }
    });
  }

  deleteStudent(student: Student): void {
    if (!student.id || !window.confirm(`Delete "${student.name}" from MySQL?`)) {
      return;
    }
    this.api.delete(student.id).subscribe({
      next: () => {
        this.students = this.students.filter((s) => s.id !== student.id);
        this.successMessage = `Deleted "${student.name}".`;
      },
      error: (err: ParsedApiError) => {
        this.errorMessage = err.message;
      }
    });
  }
}
