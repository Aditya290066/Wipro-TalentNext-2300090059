import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  readonly serviceInstanceId = 'SVC-' + Math.floor(1000 + Math.random() * 9000);
  readonly createdAt = new Date().toLocaleTimeString();

  private readonly students: Student[] = [
    {
      studentId: 1,
      rollNumber: 'WTN-701',
      name: 'Aarav Sharma',
      department: 'CSE',
      marks: 91,
      email: 'aarav.sharma@college.edu',
    },
    {
      studentId: 2,
      rollNumber: 'WTN-702',
      name: 'Diya Nair',
      department: 'ECE',
      marks: 85,
      email: 'diya.nair@college.edu',
    },
    {
      studentId: 3,
      rollNumber: 'WTN-703',
      name: 'Rohan Verma',
      department: 'IT',
      marks: 74,
      email: 'rohan.verma@college.edu',
    },
    {
      studentId: 4,
      rollNumber: 'WTN-704',
      name: 'Sneha Reddy',
      department: 'CSE',
      marks: 88,
      email: 'sneha.reddy@college.edu',
    },
  ];

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((student) => student.studentId === id);
  }

  getDepartments(): string[] {
    return [...new Set(this.students.map((student) => student.department))];
  }
}
