import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  readonly instanceId = 'ROOT-DI-' + Math.floor(1000 + Math.random() * 9000);

  private students: Student[] = [
    {
      studentId: 1,
      rollNumber: 'WTN-801',
      name: 'Aarav Sharma',
      department: 'CSE',
      semester: 6,
      marks: 92,
      email: 'aarav.sharma@college.edu',
    },
    {
      studentId: 2,
      rollNumber: 'WTN-802',
      name: 'Diya Nair',
      department: 'ECE',
      semester: 6,
      marks: 85,
      email: 'diya.nair@college.edu',
    },
    {
      studentId: 3,
      rollNumber: 'WTN-803',
      name: 'Rohan Verma',
      department: 'IT',
      semester: 5,
      marks: 74,
      email: 'rohan.verma@college.edu',
    },
    {
      studentId: 4,
      rollNumber: 'WTN-804',
      name: 'Sneha Reddy',
      department: 'CSE',
      semester: 6,
      marks: 89,
      email: 'sneha.reddy@college.edu',
    },
    {
      studentId: 5,
      rollNumber: 'WTN-805',
      name: 'Vikram Rao',
      department: 'MECH',
      semester: 7,
      marks: 37,
      email: 'vikram.rao@college.edu',
    },
  ];

  private nextId = 6;

  getStudents(): Student[] {
    return this.students;
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.studentId === id);
  }

  addStudent(student: Omit<Student, 'studentId'>): Student {
    const created: Student = {
      studentId: this.nextId++,
      ...student,
    };
    this.students.push(created);
    return created;
  }

  updateStudent(student: Student): boolean {
    const index = this.students.findIndex((s) => s.studentId === student.studentId);
    if (index === -1) {
      return false;
    }
    this.students[index] = { ...student };
    return true;
  }

  deleteStudent(id: number): boolean {
    const index = this.students.findIndex((s) => s.studentId === id);
    if (index === -1) {
      return false;
    }
    this.students.splice(index, 1);
    return true;
  }

  getAverageMarks(): number {
    if (this.students.length === 0) return 0;
    const total = this.students.reduce((sum, s) => sum + s.marks, 0);
    return Math.round((total / this.students.length) * 10) / 10;
  }

  getPassedCount(): number {
    return this.students.filter((s) => s.marks >= 40).length;
  }
}
