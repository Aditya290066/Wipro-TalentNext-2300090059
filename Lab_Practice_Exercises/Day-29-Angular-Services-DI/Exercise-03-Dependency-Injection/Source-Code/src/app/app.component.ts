import { Component } from '@angular/core';
import { StudentStatsComponent } from './student-stats/student-stats.component';
import { StudentComponent } from './student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent, StudentStatsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'Dependency Injection — Shared Singleton';
}
