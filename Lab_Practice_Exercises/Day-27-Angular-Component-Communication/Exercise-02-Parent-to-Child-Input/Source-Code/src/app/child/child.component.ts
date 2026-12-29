import { Component, Input } from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  @Input({ required: true }) student!: Student;
  @Input() batchLabel = 'Default Batch';

  get status(): string {
    if (this.student.marks >= 85) return 'Distinction';
    if (this.student.marks >= 40) return 'Pass';
    return 'Needs Improvement';
  }

  get badgeClass(): string {
    if (this.student.marks >= 85) return 'badge badge-distinction';
    if (this.student.marks >= 40) return 'badge badge-pass';
    return 'badge badge-fail';
  }
}
