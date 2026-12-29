import { Component } from '@angular/core';
import { Student } from './models/student.model';
import { StudentCardComponent } from './student-card/student-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'Reusable Student Card Component';

  readonly firstStudent: Student = {
    id: 1,
    rollNumber: 'WTN-301',
    name: 'Aarav Sharma',
    department: 'CSE',
    semester: 6,
    marks: 91,
    email: 'aarav.sharma@college.edu',
  };

  readonly secondStudent: Student = {
    id: 2,
    rollNumber: 'WTN-302',
    name: 'Priya Menon',
    department: 'ECE',
    semester: 5,
    marks: 74,
    email: 'priya.menon@college.edu',
  };

  selectedStudent: Student = this.firstStudent;

  onStudentSelected(student: Student): void {
    this.selectedStudent = student;
  }
}
