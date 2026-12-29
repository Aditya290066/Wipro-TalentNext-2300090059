import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
  id: number;
  name: string;
  department: 'CSE' | 'ECE' | 'IT' | 'CSIT' | 'MECH';
  email: string;
  admissionDate: Date;
  tuitionFee: number;
  marks: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  departments: string[] = ['All', 'CSE', 'ECE', 'IT', 'CSIT', 'MECH'];
  selectedDepartment = 'All';
  searchQuery = '';

  students: Student[] = [
    {
      id: 101,
      name: 'Aarav Sharma',
      department: 'CSE',
      email: 'aarav.sharma@student.edu',
      admissionDate: new Date(2023, 7, 14),
      tuitionFee: 85000,
      marks: 92.5,
    },
    {
      id: 102,
      name: 'Priya Nair',
      department: 'ECE',
      email: 'priya.nair@student.edu',
      admissionDate: new Date(2023, 7, 18),
      tuitionFee: 82000,
      marks: 78.25,
    },
    {
      id: 103,
      name: 'Rohan Verma',
      department: 'IT',
      email: 'rohan.verma@student.edu',
      admissionDate: new Date(2024, 0, 10),
      tuitionFee: 80000,
      marks: 64.75,
    },
    {
      id: 104,
      name: 'Sneha Patel',
      department: 'CSIT',
      email: 'sneha.patel@student.edu',
      admissionDate: new Date(2023, 7, 21),
      tuitionFee: 86500,
      marks: 89.4,
    },
    {
      id: 105,
      name: 'Vikram Rao',
      department: 'MECH',
      email: 'vikram.rao@student.edu',
      admissionDate: new Date(2024, 6, 15),
      tuitionFee: 77000,
      marks: 34.5,
    },
    {
      id: 106,
      name: 'Ananya Iyer',
      department: 'CSE',
      email: 'ananya.iyer@student.edu',
      admissionDate: new Date(2024, 6, 19),
      tuitionFee: 85000,
      marks: 81.2,
    },
  ];

  get filteredStudents(): Student[] {
    const query = this.searchQuery.trim().toLowerCase();
    return this.students.filter((student) => {
      const matchesDept =
        this.selectedDepartment === 'All' || student.department === this.selectedDepartment;
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);
      return matchesDept && matchesSearch;
    });
  }

  get averageMarks(): number {
    const list = this.filteredStudents;
    if (list.length === 0) return 0;
    return list.reduce((sum, s) => sum + s.marks, 0) / list.length;
  }

  selectDepartment(dept: string): void {
    this.selectedDepartment = dept;
  }

  resetFilters(): void {
    this.selectedDepartment = 'All';
    this.searchQuery = '';
  }

  getRowClass(marks: number): string {
    if (marks >= 75) return 'row-distinction';
    if (marks >= 40) return 'row-pass';
    return 'row-fail';
  }

  getBarColor(marks: number): string {
    if (marks >= 75) return '#1d4ed8';
    if (marks >= 40) return '#15803d';
    return '#b91c1c';
  }
}
