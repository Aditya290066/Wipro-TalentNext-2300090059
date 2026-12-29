import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface StudentMark {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  compactMode = false;

  students: StudentMark[] = [
    { id: 101, name: 'Aarav Sharma', department: 'CSE', marks: 94 },
    { id: 102, name: 'Priya Nair', department: 'ECE', marks: 78 },
    { id: 103, name: 'Rohan Verma', department: 'IT', marks: 62 },
    { id: 104, name: 'Sneha Patel', department: 'CSIT', marks: 48 },
    { id: 105, name: 'Vikram Rao', department: 'MECH', marks: 31 },
  ];

  getRowClasses(marks: number): Record<string, boolean> {
    return {
      'row-distinction': marks >= 75,
      'row-pass': marks >= 40 && marks < 75,
      'row-fail': marks < 40,
    };
  }

  getBadgeClasses(marks: number): Record<string, boolean> {
    return {
      badge: true,
      'badge-distinction': marks >= 75,
      'badge-pass': marks >= 40 && marks < 75,
      'badge-fail': marks < 40,
    };
  }

  getProgressStyle(marks: number): Record<string, string> {
    const color = marks >= 75 ? '#1d4ed8' : marks >= 40 ? '#15803d' : '#b91c1c';
    return {
      width: `${marks}%`,
      'background-color': color,
    };
  }

  getCategory(marks: number): string {
    if (marks >= 75) return 'Distinction';
    if (marks >= 40) return 'Pass';
    return 'Fail';
  }

  boostStudent(student: StudentMark, delta: number): void {
    student.marks = Math.max(0, Math.min(100, student.marks + delta));
  }
}
