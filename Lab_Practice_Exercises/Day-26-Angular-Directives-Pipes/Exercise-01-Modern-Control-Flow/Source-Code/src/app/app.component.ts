import { Component } from '@angular/core';

interface Student {
  id: number;
  name: string;
  department: string;
  marks: number;
  role: 'CR' | 'SCHOLAR' | 'MEMBER';
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  showList = true;
  selectedRole: 'CR' | 'SCHOLAR' | 'MEMBER' | 'GUEST' = 'CR';

  students: Student[] = [
    { id: 101, name: 'Aarav Sharma', department: 'CSE', marks: 92, role: 'SCHOLAR' },
    { id: 102, name: 'Priya Nair', department: 'ECE', marks: 78, role: 'CR' },
    { id: 103, name: 'Rohan Verma', department: 'IT', marks: 61, role: 'MEMBER' },
    { id: 104, name: 'Sneha Patel', department: 'CSIT', marks: 86, role: 'SCHOLAR' },
    { id: 105, name: 'Vikram Rao', department: 'MECH', marks: 34, role: 'MEMBER' },
  ];

  toggleList(): void {
    this.showList = !this.showList;
  }

  selectRole(role: 'CR' | 'SCHOLAR' | 'MEMBER' | 'GUEST'): void {
    this.selectedRole = role;
  }
}
