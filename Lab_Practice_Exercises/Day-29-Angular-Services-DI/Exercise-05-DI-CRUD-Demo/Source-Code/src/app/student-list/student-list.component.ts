import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../models/student.model';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css',
})
export class StudentListComponent {
  readonly studentService = inject(StudentService);

  @Output() editRequested = new EventEmitter<Student>();
  @Output() deleted = new EventEmitter<string>();

  readonly departments = ['All', 'CSE', 'ECE', 'IT', 'CSIT', 'MECH'];
  selectedDepartment = 'All';
  searchQuery = '';

  get filteredStudents(): Student[] {
    const query = this.searchQuery.trim().toLowerCase();
    return this.studentService.getStudents().filter((student) => {
      const matchesDept =
        this.selectedDepartment === 'All' || student.department === this.selectedDepartment;
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);
      return matchesDept && matchesSearch;
    });
  }

  requestEdit(student: Student): void {
    this.editRequested.emit(student);
  }

  deleteStudent(student: Student): void {
    this.studentService.deleteStudent(student.studentId);
    this.deleted.emit(`Deleted student "${student.name}".`);
  }

  clearFilters(): void {
    this.selectedDepartment = 'All';
    this.searchQuery = '';
  }
}
