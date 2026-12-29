import { Component } from '@angular/core';
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  LowerCasePipe,
  UpperCasePipe,
} from '@angular/common';

interface StudentFeeRecord {
  id: number;
  name: string;
  department: string;
  email: string;
  admissionDate: Date;
  tuitionFee: number;
  marks: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UpperCasePipe, LowerCasePipe, DatePipe, CurrencyPipe, DecimalPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  students: StudentFeeRecord[] = [
    {
      id: 101,
      name: 'Aarav Sharma',
      department: 'cse',
      email: 'AARAV.SHARMA@STUDENT.EDU',
      admissionDate: new Date(2023, 7, 14),
      tuitionFee: 85000,
      marks: 91.666,
    },
    {
      id: 102,
      name: 'Priya Nair',
      department: 'ece',
      email: 'PRIYA.NAIR@STUDENT.EDU',
      admissionDate: new Date(2023, 7, 18),
      tuitionFee: 82500.5,
      marks: 78.4,
    },
    {
      id: 103,
      name: 'Rohan Verma',
      department: 'it',
      email: 'ROHAN.VERMA@STUDENT.EDU',
      admissionDate: new Date(2024, 0, 10),
      tuitionFee: 79000,
      marks: 66.258,
    },
    {
      id: 104,
      name: 'Sneha Patel',
      department: 'csit',
      email: 'SNEHA.PATEL@STUDENT.EDU',
      admissionDate: new Date(2024, 6, 22),
      tuitionFee: 88000,
      marks: 94.812,
    },
  ];
}
