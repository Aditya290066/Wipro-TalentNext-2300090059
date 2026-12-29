import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  templateUrl: './student-card.component.html',
  styleUrl: './student-card.component.css',
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;
  @Output() studentSelected = new EventEmitter<Student>();

  get initials(): string {
    return this.student.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }

  get gradeLabel(): string {
    if (this.student.marks >= 85) return 'Distinction';
    if (this.student.marks >= 40) return 'Pass';
    return 'Fail';
  }

  get gradeClass(): string {
    if (this.student.marks >= 85) return 'badge badge-distinction';
    if (this.student.marks >= 40) return 'badge badge-pass';
    return 'badge badge-fail';
  }

  selectCard(): void {
    this.studentSelected.emit(this.student);
  }
}
