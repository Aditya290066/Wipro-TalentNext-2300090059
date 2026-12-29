import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  studentName = 'Priya Nair';
  department = 'ECE';
  internalMarks = 26;
  examMarks = 58;
  maxMarks = 100;
  attendancePercent = 92;

  getTotalMarks(): number {
    return this.internalMarks + this.examMarks;
  }

  getGrade(): string {
    const total = this.getTotalMarks();
    if (total >= 85) return 'A+ (Distinction)';
    if (total >= 70) return 'A (First Class)';
    if (total >= 55) return 'B (Second Class)';
    if (total >= 40) return 'C (Pass)';
    return 'F (Fail)';
  }

  getGreeting(): string {
    return `Welcome back, ${this.studentName}!`;
  }
}
