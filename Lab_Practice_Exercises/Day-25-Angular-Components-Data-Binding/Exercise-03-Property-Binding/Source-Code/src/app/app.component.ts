import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  studentName = 'Aarav Sharma';
  email = 'aarav.sharma@student.edu';
  department = 'CSE';
  marks = 82;
  avatarUrl = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='60' fill='%23dbeafe'/%3E%3Ccircle cx='60' cy='46' r='22' fill='%231d4ed8'/%3E%3Cpath d='M24 102c4-22 20-34 36-34s32 12 36 34' fill='%231d4ed8'/%3E%3C/svg%3E";
  avatarAlt = 'Inline SVG avatar for Aarav Sharma';
  avatarTitle = 'Student Profile Photo (bound via [title])';
  isSubmissionLocked = true;
  readonlyCode = '23CSE101-VERIFIED';

  get isPassed(): boolean {
    return this.marks >= 40;
  }

  toggleLock(): void {
    this.isSubmissionLocked = !this.isSubmissionLocked;
  }

  toggleResult(): void {
    this.marks = this.marks >= 40 ? 34 : 82;
  }
}
