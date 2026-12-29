import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Student } from '../../models/student.model';

export interface StudentDialogData {
  mode: 'add' | 'edit';
  student?: Student;
}

@Component({
  selector: 'app-student-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './student-dialog.component.html',
  styleUrl: './student-dialog.component.css'
})
export class StudentDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<StudentDialogComponent>);

  readonly departments = [
    'Computer Science',
    'Information Tech',
    'Electronics',
    'Data Science',
    'Mechanical',
    'Civil'
  ];

  readonly form: FormGroup;
  readonly isEdit: boolean;

  constructor(@Inject(MAT_DIALOG_DATA) public data: StudentDialogData) {
    this.isEdit = data.mode === 'edit';
    const s = data.student;
    this.form = this.fb.group({
      name: [s?.name ?? '', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: [s?.email ?? '', [Validators.required, Validators.email, Validators.maxLength(150)]],
      phone: [s?.phone ?? '', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      department: [s?.department ?? '', [Validators.required]],
      marks: [s?.marks ?? null, [Validators.required, Validators.min(0), Validators.max(100)]],
      status: [s?.status ?? 'Active', [Validators.required]]
    });
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.form.getRawValue() as Student);
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }
}
