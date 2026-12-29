import { Component } from '@angular/core';
import { Student } from '../models/student.model';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css',
})
export class StudentComponent {
  // Constructor Injection syntax
  constructor(readonly studentService: StudentService) {}

  get students(): Student[] {
    return this.studentService.getStudents();
  }

  toggleStatus(id: number): void {
    this.studentService.toggleActive(id);
  }

  addSample(): void {
    this.studentService.addQuickStudent();
  }
}
