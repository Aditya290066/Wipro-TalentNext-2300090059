import { Component, OnInit } from '@angular/core';
import { Student } from '../models/student.model';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css',
})
export class StudentComponent implements OnInit {
  // No hardcoded student array here — fetched cleanly from StudentService
  students: Student[] = [];
  departments: string[] = [];
  selectedDepartment = 'All';

  constructor(private readonly studentService: StudentService) {}

  ngOnInit(): void {
    this.departments = this.studentService.getDepartments();
    this.students = this.studentService.getStudents();
  }

  filterByDepartment(department: string): void {
    this.selectedDepartment = department;
    this.students = this.studentService.getStudentsByDepartment(department);
  }
}
