import { Component, Input, OnInit } from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-student-loader',
  standalone: true,
  templateUrl: './student-loader.component.html',
  styleUrl: './student-loader.component.css',
})
export class StudentLoaderComponent implements OnInit {
  @Input() batchCode = '';

  students: Student[] = [];
  isLoading = false;
  timelineLogs: { step: string; stage: string; detail: string }[] = [];

  constructor() {
    const detail = `batchCode inside constructor = "${this.batchCode || '(empty / not bound yet)'}"`;
    console.log('[constructor]', detail);
    this.timelineLogs.push({
      step: '1',
      stage: 'constructor()',
      detail,
    });
  }

  ngOnInit(): void {
    const detail = `batchCode inside ngOnInit = "${this.batchCode}" — safe to load student records now.`;
    console.log('[ngOnInit]', detail);
    this.timelineLogs.push({
      step: '2',
      stage: 'ngOnInit()',
      detail,
    });
    this.loadStudents();
  }

  loadStudents(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.students = [
        { id: 1, rollNumber: 'WTN-501', name: 'Aarav Sharma', department: 'CSE', marks: 91 },
        { id: 2, rollNumber: 'WTN-502', name: 'Diya Nair', department: 'ECE', marks: 84 },
        { id: 3, rollNumber: 'WTN-503', name: 'Rohan Verma', department: 'IT', marks: 73 },
        { id: 4, rollNumber: 'WTN-504', name: 'Sneha Reddy', department: 'CSE', marks: 88 },
        { id: 5, rollNumber: 'WTN-505', name: 'Meera Krishnan', department: 'CSIT', marks: 79 },
      ];
      this.isLoading = false;
      this.timelineLogs.push({
        step: String(this.timelineLogs.length + 1),
        stage: 'Data Loaded',
        detail: `Loaded ${this.students.length} student records for ${this.batchCode}.`,
      });
      console.log(`[Data Loaded] ${this.students.length} students loaded for ${this.batchCode}`);
    }, 350);
  }
}
