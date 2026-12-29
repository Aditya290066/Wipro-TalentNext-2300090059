import { Component, inject } from '@angular/core';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student-stats',
  standalone: true,
  templateUrl: './student-stats.component.html',
  styleUrl: './student-stats.component.css',
})
export class StudentStatsComponent {
  // Modern Angular inject() syntax
  readonly studentService = inject(StudentService);

  get totalCount(): number {
    return this.studentService.getStudents().length;
  }

  get activeCount(): number {
    return this.studentService.getActiveCount();
  }

  get averageMarks(): number {
    return this.studentService.getAverageMarks();
  }
}
