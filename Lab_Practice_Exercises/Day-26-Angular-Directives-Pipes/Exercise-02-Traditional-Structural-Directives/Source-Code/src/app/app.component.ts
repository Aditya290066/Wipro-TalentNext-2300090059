import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Student {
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
  showPassedOnly = false;
  selectedGrade = 'A';

  students: Student[] = [
    { id: 101, name: 'Aarav Sharma', department: 'CSE', marks: 91 },
    { id: 102, name: 'Priya Nair', department: 'ECE', marks: 76 },
    { id: 103, name: 'Rohan Verma', department: 'IT', marks: 58 },
    { id: 104, name: 'Vikram Rao', department: 'MECH', marks: 35 },
    { id: 105, name: 'Ananya Iyer', department: 'CSIT', marks: 84 },
  ];

  get visibleStudents(): Student[] {
    return this.showPassedOnly ? this.students.filter((s) => s.marks >= 40) : this.students;
  }

  toggleFilter(): void {
    this.showPassedOnly = !this.showPassedOnly;
  }

  setGrade(grade: string): void {
    this.selectedGrade = grade;
  }
}
