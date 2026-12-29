import { Component, EventEmitter, Output } from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  @Output() studentSelected = new EventEmitter<Student>();
  @Output() selectionCleared = new EventEmitter<void>();

  readonly students: Student[] = [
    {
      id: 1,
      rollNumber: 'WTN-201',
      name: 'Kabir Mehta',
      department: 'CSE',
      marks: 93,
      email: 'kabir.mehta@college.edu',
    },
    {
      id: 2,
      rollNumber: 'WTN-202',
      name: 'Sneha Reddy',
      department: 'ECE',
      marks: 84,
      email: 'sneha.reddy@college.edu',
    },
    {
      id: 3,
      rollNumber: 'WTN-203',
      name: 'Vikram Rao',
      department: 'IT',
      marks: 72,
      email: 'vikram.rao@college.edu',
    },
    {
      id: 4,
      rollNumber: 'WTN-204',
      name: 'Meera Krishnan',
      department: 'MECH',
      marks: 88,
      email: 'meera.krishnan@college.edu',
    },
  ];

  activeId: number | null = null;

  onChooseStudent(student: Student): void {
    this.activeId = student.id;
    this.studentSelected.emit(student);
  }

  onClear(): void {
    this.activeId = null;
    this.selectionCleared.emit();
  }
}
