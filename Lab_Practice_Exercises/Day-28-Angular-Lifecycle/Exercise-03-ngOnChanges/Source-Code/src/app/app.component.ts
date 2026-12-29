import { Component } from '@angular/core';
import { Student } from './models/change-record.model';
import { StudentDetailComponent } from './student-detail/student-detail.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentDetailComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'ngOnChanges() & SimpleChanges';

  readonly students: Student[] = [
    { id: 1, rollNumber: 'WTN-601', name: 'Aarav Sharma', department: 'CSE', baseMarks: 88 },
    { id: 2, rollNumber: 'WTN-602', name: 'Diya Nair', department: 'ECE', baseMarks: 79 },
    { id: 3, rollNumber: 'WTN-603', name: 'Rohan Verma', department: 'IT', baseMarks: 65 },
  ];

  selectedStudent: Student = this.students[0];
  currentMarks = this.students[0].baseMarks;

  selectStudent(student: Student): void {
    this.selectedStudent = student;
    this.currentMarks = student.baseMarks;
  }

  adjustMarks(delta: number): void {
    this.currentMarks = Math.max(0, Math.min(100, this.currentMarks + delta));
  }
}
