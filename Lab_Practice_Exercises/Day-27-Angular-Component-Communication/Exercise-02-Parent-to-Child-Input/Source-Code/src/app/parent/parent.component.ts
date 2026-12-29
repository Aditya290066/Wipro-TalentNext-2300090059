import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css',
})
export class ParentComponent {
  readonly batchLabel = 'Wipro TalentNext 2026 — Angular Track';

  readonly students: Student[] = [
    {
      id: 1,
      rollNumber: 'WTN-101',
      name: 'Aarav Sharma',
      department: 'CSE',
      semester: 6,
      marks: 91,
      email: 'aarav.sharma@college.edu',
    },
    {
      id: 2,
      rollNumber: 'WTN-102',
      name: 'Diya Nair',
      department: 'ECE',
      semester: 6,
      marks: 78,
      email: 'diya.nair@college.edu',
    },
    {
      id: 3,
      rollNumber: 'WTN-103',
      name: 'Rohan Verma',
      department: 'IT',
      semester: 5,
      marks: 64,
      email: 'rohan.verma@college.edu',
    },
    {
      id: 4,
      rollNumber: 'WTN-104',
      name: 'Ananya Iyer',
      department: 'CSE',
      semester: 6,
      marks: 36,
      email: 'ananya.iyer@college.edu',
    },
  ];

  selectedStudent: Student = this.students[0];

  selectStudent(student: Student): void {
    this.selectedStudent = student;
  }
}
