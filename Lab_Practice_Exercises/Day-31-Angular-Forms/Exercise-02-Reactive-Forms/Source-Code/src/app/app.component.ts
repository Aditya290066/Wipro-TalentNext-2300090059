import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface StudentRecord {
  name: string;
  email: string;
  phone: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private readonly fb = inject(FormBuilder);

  readonly departments = [
    'Computer Science',
    'Information Tech',
    'Electronics',
    'Data Science',
    'Mechanical'
  ];

  readonly registrationForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    department: ['', [Validators.required]],
    marks: [null, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  submissions: StudentRecord[] = [];
  successMessage = '';

  control(field: string): AbstractControl {
    return this.registrationForm.get(field)!;
  }

  hasError(field: string, errorKey: string): boolean {
    const ctrl = this.control(field);
    return ctrl.hasError(errorKey) && (ctrl.touched || ctrl.dirty);
  }

  onSubmit(): void {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }
    const record = this.registrationForm.getRawValue() as StudentRecord;
    this.submissions.unshift({ ...record });
    this.successMessage = `Registered "${record.name}" using Reactive FormGroup.`;
    this.registrationForm.reset();
  }

  onReset(): void {
    this.successMessage = '';
    this.registrationForm.reset();
  }
}
