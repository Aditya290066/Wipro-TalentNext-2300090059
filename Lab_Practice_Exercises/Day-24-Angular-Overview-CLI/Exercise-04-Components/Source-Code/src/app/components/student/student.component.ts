import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css',
})
export class StudentComponent {
  student = {
    id: 101,
    name: 'Aarav Sharma',
    department: 'CSE',
    email: 'aarav.sharma@student.edu',
    semester: 6,
    marks: 89,
  };
}
