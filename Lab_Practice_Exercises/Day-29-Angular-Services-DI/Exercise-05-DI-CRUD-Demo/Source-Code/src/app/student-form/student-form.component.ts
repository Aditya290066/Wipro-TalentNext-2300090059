import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../models/student.model';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css',
})
export class StudentFormComponent implements OnChanges {
  @Input() editingStudent: Student | null = null;
  @Output() saved = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();

  readonly departments = ['CSE', 'ECE', 'IT', 'CSIT', 'MECH'];

  rollNumber = '';
  name = '';
  department = 'CSE';
  semester = 6;
  marks = 75;
  email = '';
  errorMessage = '';

  constructor(readonly studentService: StudentService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editingStudent']) {
      if (this.editingStudent) {
        this.rollNumber = this.editingStudent.rollNumber;
        this.name = this.editingStudent.name;
        this.department = this.editingStudent.department;
        this.semester = this.editingStudent.semester;
        this.marks = this.editingStudent.marks;
        this.email = this.editingStudent.email;
        this.errorMessage = '';
      } else {
        this.resetForm();
      }
    }
  }

  onSubmit(): void {
    if (!this.rollNumber.trim() || !this.name.trim() || !this.email.trim()) {
      this.errorMessage = 'Roll Number, Name, and Email are required.';
      return;
    }
    const clampedMarks = Number(this.marks);
    if (Number.isNaN(clampedMarks) || clampedMarks < 0 || clampedMarks > 100) {
      this.errorMessage = 'Marks must be between 0 and 100.';
      return;
    }

    this.errorMessage = '';

    if (this.editingStudent) {
      this.studentService.updateStudent({
        studentId: this.editingStudent.studentId,
        rollNumber: this.rollNumber.trim().toUpperCase(),
        name: this.name.trim(),
        department: this.department,
        semester: Number(this.semester),
        marks: clampedMarks,
        email: this.email.trim().toLowerCase(),
      });
      this.saved.emit(`Updated student "${this.name.trim()}" successfully.`);
    } else {
      this.studentService.addStudent({
        rollNumber: this.rollNumber.trim().toUpperCase(),
        name: this.name.trim(),
        department: this.department,
        semester: Number(this.semester),
        marks: clampedMarks,
        email: this.email.trim().toLowerCase(),
      });
      this.saved.emit(`Added student "${this.name.trim()}" successfully.`);
    }

    this.resetForm();
  }

  onCancel(): void {
    this.resetForm();
    this.cancelled.emit();
  }

  private resetForm(): void {
    this.rollNumber = '';
    this.name = '';
    this.department = 'CSE';
    this.semester = 6;
    this.marks = 75;
    this.email = '';
    this.errorMessage = '';
  }
}
