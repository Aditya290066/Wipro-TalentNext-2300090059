import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from './models/student.model';
import { StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'Creating StudentService';
  readonly students: Student[];
  readonly departments: string[];
  readonly serviceId: string;
  readonly serviceCreatedAt: string;

  lookupId = 1;
  foundStudent: Student | undefined;
  lookupPerformed = false;

  constructor(private readonly studentService: StudentService) {
    this.students = this.studentService.getStudents();
    this.departments = this.studentService.getDepartments();
    this.serviceId = this.studentService.serviceInstanceId;
    this.serviceCreatedAt = this.studentService.createdAt;
  }

  lookupById(): void {
    this.lookupPerformed = true;
    this.foundStudent = this.studentService.getStudentById(Number(this.lookupId));
  }
}
