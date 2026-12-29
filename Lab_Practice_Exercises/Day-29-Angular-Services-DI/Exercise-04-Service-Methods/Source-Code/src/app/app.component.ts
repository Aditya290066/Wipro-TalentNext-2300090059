import { Component, OnInit } from '@angular/core';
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
export class AppComponent implements OnInit {
  readonly title = 'StudentService CRUD Methods';
  students: Student[] = [];
  actionLog: string[] = [];

  lookupId = 1;
  name = '';
  department = 'CSE';
  marks = 80;
  email = '';

  constructor(private readonly studentService: StudentService) {}

  ngOnInit(): void {
    this.runGetStudents();
  }

  private log(message: string): void {
    const time = new Date().toLocaleTimeString();
    this.actionLog.unshift(`[${time}] ${message}`);
    if (this.actionLog.length > 8) {
      this.actionLog.pop();
    }
  }

  runGetStudents(): void {
    this.students = this.studentService.getStudents();
    this.log(`getStudents() -> returned ${this.students.length} records`);
  }

  runGetById(): void {
    const found = this.studentService.getStudentById(Number(this.lookupId));
    if (found) {
      this.log(`getStudentById(${this.lookupId}) -> found ${found.name} (${found.marks} marks)`);
    } else {
      this.log(`getStudentById(${this.lookupId}) -> undefined`);
    }
  }

  runAddStudent(): void {
    if (!this.name.trim() || !this.email.trim()) {
      this.log('addStudent() skipped -> name and email are required');
      return;
    }
    const created = this.studentService.addStudent({
      name: this.name.trim(),
      department: this.department,
      marks: Number(this.marks),
      email: this.email.trim(),
    });
    this.log(`addStudent() -> created ID ${created.studentId} (${created.name})`);
    this.name = '';
    this.email = '';
    this.marks = 80;
    this.students = this.studentService.getStudents();
  }

  runBoostMarks(student: Student): void {
    const updated: Student = { ...student, marks: Math.min(100, student.marks + 5) };
    const ok = this.studentService.updateStudent(updated);
    this.log(`updateStudent(${student.studentId}) -> ${ok} (new marks: ${updated.marks})`);
    this.students = this.studentService.getStudents();
  }

  runDeleteStudent(id: number): void {
    const ok = this.studentService.deleteStudent(id);
    this.log(`deleteStudent(${id}) -> ${ok}`);
    this.students = this.studentService.getStudents();
  }
}
