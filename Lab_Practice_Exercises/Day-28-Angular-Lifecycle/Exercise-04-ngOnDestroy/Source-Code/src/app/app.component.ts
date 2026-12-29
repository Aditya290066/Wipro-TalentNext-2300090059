import { Component } from '@angular/core';
import { SessionTimerComponent } from './session-timer/session-timer.component';

interface EventItem {
  id: number;
  time: string;
  message: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SessionTimerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'ngOnDestroy() Cleanup Demo';
  isTimerMounted = true;
  private nextId = 1;
  logs: EventItem[] = [];

  toggleTimer(): void {
    this.isTimerMounted = !this.isTimerMounted;
  }

  onLifecycleEvent(message: string): void {
    this.logs.unshift({
      id: this.nextId++,
      time: new Date().toLocaleTimeString(),
      message,
    });
    if (this.logs.length > 10) {
      this.logs.pop();
    }
  }

  clearLogs(): void {
    this.logs = [];
  }
}
