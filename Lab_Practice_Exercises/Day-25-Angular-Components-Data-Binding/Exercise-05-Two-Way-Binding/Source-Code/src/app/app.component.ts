import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  studentName = 'Sneha Patel';
  department = 'CSIT';
  email = 'sneha.patel@student.edu';
  marks = 86;

  departments = ['CSE', 'ECE', 'IT', 'CSIT', 'MECH'];

  get statusLabel(): string {
    return this.marks >= 40 ? 'PASS' : 'FAIL';
  }

  get gradeLabel(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 55) return 'C';
    if (this.marks >= 40) return 'D';
    return 'F';
  }

  resetDefaults(): void {
    this.studentName = 'Sneha Patel';
    this.department = 'CSIT';
    this.email = 'sneha.patel@student.edu';
    this.marks = 86;
  }
}
