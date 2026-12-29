import { Component } from '@angular/core';
import { LifecycleDemoComponent } from './lifecycle-demo/lifecycle-demo.component';
import { LifecycleLogEntry } from './models/lifecycle-log.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LifecycleDemoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'All 8 Angular Lifecycle Hooks';

  private readonly students = [
    { name: 'Aarav Sharma', marks: 88 },
    { name: 'Diya Nair', marks: 94 },
    { name: 'Rohan Verma', marks: 76 },
  ];
  private studentIndex = 0;

  isMounted = true;
  studentName = this.students[0].name;
  marks = this.students[0].marks;

  // Un-bound buffer: hooks write here safely without triggering ExpressionChangedAfterItHasBeenCheckedError
  private rawLogs: LifecycleLogEntry[] = [];
  private seq = 1;

  // Template-bound snapshot updated safely outside lifecycle *Checked hooks
  visibleLogs: LifecycleLogEntry[] = [];

  readonly recordHook = (
    hook: string,
    phase: LifecycleLogEntry['phase'],
    message: string
  ): void => {
    this.rawLogs.push({
      seq: this.seq++,
      hook,
      phase,
      message,
      time: new Date().toLocaleTimeString(),
    });
  };

  private scheduleSnapshot(): void {
    setTimeout(() => {
      this.visibleLogs = [...this.rawLogs];
    }, 0);
  }

  refreshLog(): void {
    this.visibleLogs = [...this.rawLogs];
  }

  toggleMount(): void {
    this.isMounted = !this.isMounted;
    this.scheduleSnapshot();
  }

  switchStudent(): void {
    this.studentIndex = (this.studentIndex + 1) % this.students.length;
    this.studentName = this.students[this.studentIndex].name;
    this.marks = this.students[this.studentIndex].marks;
    this.scheduleSnapshot();
  }

  increaseMarks(): void {
    this.marks = Math.min(100, this.marks + 5);
    this.scheduleSnapshot();
  }

  triggerCheck(): void {
    console.log('[Parent] Manual change detection button clicked');
    this.scheduleSnapshot();
  }

  clearLogs(): void {
    this.rawLogs = [];
    this.visibleLogs = [];
    this.seq = 1;
    console.clear();
  }
}
