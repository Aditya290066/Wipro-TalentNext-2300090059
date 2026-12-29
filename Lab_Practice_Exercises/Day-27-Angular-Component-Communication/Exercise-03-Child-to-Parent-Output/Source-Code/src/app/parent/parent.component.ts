import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css',
})
export class ParentComponent {
  receivedStudent: Student | null = null;
  eventCount = 0;
  eventLog: string[] = [];

  onStudentSelected(student: Student): void {
    this.receivedStudent = student;
    this.eventCount++;
    const time = new Date().toLocaleTimeString();
    this.eventLog.unshift(`[${time}] Received studentSelected: ${student.name} (${student.rollNumber})`);
    if (this.eventLog.length > 5) {
      this.eventLog.pop();
    }
  }

  onSelectionCleared(): void {
    this.receivedStudent = null;
    const time = new Date().toLocaleTimeString();
    this.eventLog.unshift(`[${time}] Received selectionCleared event`);
    if (this.eventLog.length > 5) {
      this.eventLog.pop();
    }
  }
}
