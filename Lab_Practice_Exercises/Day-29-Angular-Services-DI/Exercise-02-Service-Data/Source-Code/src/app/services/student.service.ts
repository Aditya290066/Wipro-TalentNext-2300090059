import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  // Data now lives in the service layer instead of inside components
  private readonly students: Student[] = [
    { studentId: 1, rollNumber: 'WTN-711', name: 'Aarav Sharma', department: 'CSE', semester: 6, marks: 92 },
    { studentId: 2, rollNumber: 'WTN-712', name: 'Diya Nair', department: 'ECE', semester: 6, marks: 86 },
    { studentId: 3, rollNumber: 'WTN-713', name: 'Rohan Verma', department: 'IT', semester: 5, marks: 73 },
    { studentId: 4, rollNumber: 'WTN-714', name: 'Sneha Reddy', department: 'CSE', semester: 6, marks: 89 },
    { studentId: 5, rollNumber: 'WTN-715', name: 'Vikram Rao', department: 'MECH', semester: 7, marks: 38 },
  ];

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentsByDepartment(department: string): Student[] {
    if (department === 'All') {
      return this.getStudents();
    }
    return this.students.filter((student) => student.department === department);
  }

  getDepartments(): string[] {
    return ['All', ...new Set(this.students.map((student) => student.department))];
  }
}
