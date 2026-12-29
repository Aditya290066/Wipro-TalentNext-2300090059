import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  readonly instanceId = 'ROOT-SVC-' + Math.floor(100 + Math.random() * 900);
  readonly createdAt = new Date().toLocaleTimeString();

  private students: Student[] = [
    { studentId: 1, rollNumber: 'WTN-721', name: 'Aarav Sharma', department: 'CSE', marks: 91, active: true },
    { studentId: 2, rollNumber: 'WTN-722', name: 'Diya Nair', department: 'ECE', marks: 84, active: true },
    { studentId: 3, rollNumber: 'WTN-723', name: 'Rohan Verma', department: 'IT', marks: 72, active: false },
    { studentId: 4, rollNumber: 'WTN-724', name: 'Sneha Reddy', department: 'CSE', marks: 89, active: true },
  ];

  private nextId = 5;

  getStudents(): Student[] {
    return this.students;
  }

  getActiveCount(): number {
    return this.students.filter((s) => s.active).length;
  }

  getAverageMarks(): number {
    if (this.students.length === 0) return 0;
    const total = this.students.reduce((sum, s) => sum + s.marks, 0);
    return Math.round((total / this.students.length) * 10) / 10;
  }

  toggleActive(id: number): void {
    const student = this.students.find((s) => s.studentId === id);
    if (student) {
      student.active = !student.active;
    }
  }

  addQuickStudent(): void {
    const names = ['Kavya Joshi', 'Nikhil Rao', 'Ishita Das', 'Arjun Menon'];
    const depts = ['CSE', 'ECE', 'IT', 'CSIT'];
    const pick = (this.nextId - 5) % names.length;
    this.students.push({
      studentId: this.nextId,
      rollNumber: `WTN-72${this.nextId}`,
      name: names[pick],
      department: depts[pick],
      marks: 70 + ((this.nextId * 7) % 26),
      active: true,
    });
    this.nextId++;
  }
}
