import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-session-timer',
  standalone: true,
  templateUrl: './session-timer.component.html',
  styleUrl: './session-timer.component.css',
})
export class SessionTimerComponent implements OnInit, OnDestroy {
  @Output() lifecycleEvent = new EventEmitter<string>();

  elapsedSeconds = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;
  readonly startedAt = new Date().toLocaleTimeString();

  ngOnInit(): void {
    console.log('[ngOnInit] Starting setInterval timer in SessionTimerComponent');
    this.lifecycleEvent.emit('ngOnInit(): Started live session timer (interval every 1s).');

    this.timerId = setInterval(() => {
      this.elapsedSeconds++;
      console.log(`[Timer Tick] Active seconds: ${this.elapsedSeconds}`);
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    const msg = `ngOnDestroy(): Cleared interval cleanly after ${this.elapsedSeconds}s (no memory leak).`;
    console.log(`[ngOnDestroy] ${msg}`);
    this.lifecycleEvent.emit(msg);
  }
}
