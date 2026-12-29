import { Component } from '@angular/core';
import { Student } from '../models/student.model';
import { StudentCardComponent } from '../student-card/student-card.component';

interface SelectionHistoryItem {
  id: number;
  studentName: string;
  rollNumber: string;
  timestamp: string;
}

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [StudentCardComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css',
})
export class ParentComponent {
  readonly students: Student[] = [
    {
      id: 1,
      rollNumber: 'WTN-401',
      name: 'Aarav Sharma',
      department: 'CSE',
      semester: 6,
      marks: 92,
      attendance: 96,
      email: 'aarav.sharma@college.edu',
      city: 'Bengaluru',
    },
    {
      id: 2,
      rollNumber: 'WTN-402',
      name: 'Diya Nair',
      department: 'ECE',
      semester: 6,
      marks: 86,
      attendance: 91,
      email: 'diya.nair@college.edu',
      city: 'Kochi',
    },
    {
      id: 3,
      rollNumber: 'WTN-403',
      name: 'Rohan Verma',
      department: 'IT',
      semester: 5,
      marks: 74,
      attendance: 84,
      email: 'rohan.verma@college.edu',
      city: 'Pune',
    },
    {
      id: 4,
      rollNumber: 'WTN-404',
      name: 'Sneha Reddy',
      department: 'CSE',
      semester: 6,
      marks: 89,
      attendance: 94,
      email: 'sneha.reddy@college.edu',
      city: 'Hyderabad',
    },
    {
      id: 5,
      rollNumber: 'WTN-405',
      name: 'Vikram Rao',
      department: 'MECH',
      semester: 7,
      marks: 37,
      attendance: 68,
      email: 'vikram.rao@college.edu',
      city: 'Chennai',
    },
    {
      id: 6,
      rollNumber: 'WTN-406',
      name: 'Meera Krishnan',
      department: 'CSIT',
      semester: 5,
      marks: 68,
      attendance: 82,
      email: 'meera.krishnan@college.edu',
      city: 'Coimbatore',
    },
  ];

  selectedStudent: Student | null = this.students[0];
  selectionCount = 1;
  private nextHistoryId = 2;
  history: SelectionHistoryItem[] = [
    {
      id: 1,
      studentName: this.students[0].name,
      rollNumber: this.students[0].rollNumber,
      timestamp: new Date().toLocaleTimeString(),
    },
  ];

  get averageMarks(): number {
    const total = this.students.reduce((sum, s) => sum + s.marks, 0);
    return Math.round((total / this.students.length) * 10) / 10;
  }

  onStudentSelected(student: Student): void {
    this.selectedStudent = student;
    this.selectionCount++;
    this.history.unshift({
      id: this.nextHistoryId++,
      studentName: student.name,
      rollNumber: student.rollNumber,
      timestamp: new Date().toLocaleTimeString(),
    });
    if (this.history.length > 6) {
      this.history.pop();
    }
  }

  clearSelection(): void {
    this.selectedStudent = null;
  }
}
