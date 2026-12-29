import { Component } from '@angular/core';
import { Student } from './models/student.model';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentListComponent } from './student-list/student-list.component';
import { StudentStatsComponent } from './student-stats/student-stats.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentStatsComponent, StudentFormComponent, StudentListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'Student Management CRUD via DI';
  editingStudent: Student | null = null;
  statusMessage = '';

  onEditRequested(student: Student): void {
    this.editingStudent = { ...student };
    this.statusMessage = '';
  }

  onSaved(message: string): void {
    this.editingStudent = null;
    this.statusMessage = message;
  }

  onCancelled(): void {
    this.editingStudent = null;
  }

  onDeleted(message: string): void {
    this.editingStudent = null;
    this.statusMessage = message;
  }
}
