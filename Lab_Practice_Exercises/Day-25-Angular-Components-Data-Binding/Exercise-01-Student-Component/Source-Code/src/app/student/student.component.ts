import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css',
})
export class StudentComponent {
  studentId = 101;
  studentName = 'Aarav Sharma';
  rollNumber = '23CSE101';
  department = 'Computer Science & Engineering';
  email = 'aarav.sharma@student.edu';
  semester = 6;
  marks = 88;
  status = 'Active';
}
