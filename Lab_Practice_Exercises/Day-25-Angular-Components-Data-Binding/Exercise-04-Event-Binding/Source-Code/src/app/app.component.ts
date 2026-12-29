import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  studentName = 'Rohan Verma';
  marks = 72;
  attendanceDays = 18;
  showDetails = true;
  typedNote = '';
  savedNotes: string[] = ['Submitted Assignment 1', 'Completed Lab 23'];
  lastEventMessage = 'No action performed yet. Click any control below.';

  adjustMarks(delta: number): void {
    const next = Math.max(0, Math.min(100, this.marks + delta));
    this.marks = next;
    this.lastEventMessage = `(click) updated marks to ${this.marks}/100`;
  }

  markPresent(): void {
    this.attendanceDays += 1;
    this.lastEventMessage = `(click) marked present — total days: ${this.attendanceDays}`;
  }

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
    this.lastEventMessage = `(click) toggled details visibility: ${this.showDetails ? 'Shown' : 'Hidden'}`;
  }

  onNoteInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.typedNote = target.value;
    this.lastEventMessage = `(input) live draft: "${this.typedNote}"`;
  }

  addNoteFromEnter(inputEl: HTMLInputElement): void {
    const text = inputEl.value.trim();
    if (!text) return;
    this.savedNotes.unshift(text);
    this.typedNote = '';
    inputEl.value = '';
    this.lastEventMessage = `(keyup.enter) added note: "${text}"`;
  }

  onQuickSubmit(event: Event, inputEl: HTMLInputElement): void {
    event.preventDefault();
    const text = inputEl.value.trim();
    if (!text) {
      return;
    }
    this.savedNotes.unshift(text);
    this.typedNote = '';
    inputEl.value = '';
    this.lastEventMessage = `(submit) saved note: "${text}"`;
  }

  resetAll(): void {
    this.marks = 72;
    this.attendanceDays = 18;
    this.showDetails = true;
    this.typedNote = '';
    this.savedNotes = ['Submitted Assignment 1', 'Completed Lab 23'];
    this.lastEventMessage = '(click) reset all counters to initial values';
  }
}
