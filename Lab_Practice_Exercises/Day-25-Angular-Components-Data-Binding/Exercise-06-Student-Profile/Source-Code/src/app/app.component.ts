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
  studentId = 101;
  studentName = 'Aarav Sharma';
  department = 'CSE';
  email = 'aarav.sharma@student.edu';
  marks = 88;
  semester = 6;
  editMode = false;
  savedCount = 0;
  lastUpdated = 'Not modified yet';
  avatarUrl = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='60' fill='%23dbeafe'/%3E%3Ccircle cx='60' cy='46' r='22' fill='%231d4ed8'/%3E%3Cpath d='M24 102c4-22 20-34 36-34s32 12 36 34' fill='%231d4ed8'/%3E%3C/svg%3E";
  departments = ['CSE', 'ECE', 'IT', 'CSIT', 'MECH'];

  get isPassed(): boolean {
    return this.marks >= 40;
  }

  get grade(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 55) return 'C';
    if (this.marks >= 40) return 'D';
    return 'F';
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
  }

  saveProfile(): void {
    this.savedCount += 1;
    this.editMode = false;
    this.lastUpdated = new Date().toLocaleTimeString();
  }

  adjustMarks(delta: number): void {
    this.marks = Math.max(0, Math.min(100, this.marks + delta));
    this.lastUpdated = new Date().toLocaleTimeString();
  }

  resetProfile(): void {
    this.studentName = 'Aarav Sharma';
    this.department = 'CSE';
    this.email = 'aarav.sharma@student.edu';
    this.marks = 88;
    this.semester = 6;
    this.editMode = false;
    this.lastUpdated = 'Reset to defaults';
  }
}
