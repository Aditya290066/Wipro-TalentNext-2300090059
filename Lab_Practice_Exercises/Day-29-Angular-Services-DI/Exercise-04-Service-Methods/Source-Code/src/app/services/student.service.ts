import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [
    { studentId: 1, name: 'Aarav Sharma', department: 'CSE', marks: 91, email: 'aarav.sharma@college.edu' },
    { studentId: 2, name: 'Diya Nair', department: 'ECE', marks: 84, email: 'diya.nair@college.edu' },
    { studentId: 3, name: 'Rohan Verma', department: 'IT', marks: 72, email: 'rohan.verma@college.edu' },
  ];

  private nextId = 4;

  getStudents(): Student[] {
    return this.students.map((student) => ({ ...student }));
  }

  getStudentById(id: number): Student | undefined {
    const found = this.students.find((student) => student.studentId === id);
    return found ? { ...found } : undefined;
  }

  addStudent(student: Omit<Student, 'studentId'>): Student {
    const created: Student = {
      studentId: this.nextId++,
      ...student,
    };
    this.students.push(created);
    return { ...created };
  }

  updateStudent(student: Student): boolean {
    const index = this.students.findIndex((item) => item.studentId === student.studentId);
    if (index === -1) {
      return false;
    }
    this.students[index] = { ...student };
    return true;
  }

  deleteStudent(id: number): boolean {
    const index = this.students.findIndex((item) => item.studentId === id);
    if (index === -1) {
      return false;
    }
    this.students.splice(index, 1);
    return true;
  }
}
