import { Component, inject } from '@angular/core';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student-stats',
  standalone: true,
  templateUrl: './student-stats.component.html',
  styleUrl: './student-stats.component.css',
})
export class StudentStatsComponent {
  readonly studentService = inject(StudentService);

  get total(): number {
    return this.studentService.getStudents().length;
  }

  get passed(): number {
    return this.studentService.getPassedCount();
  }

  get failed(): number {
    return this.total - this.passed;
  }

  get average(): number {
    return this.studentService.getAverageMarks();
  }
}
