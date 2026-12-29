import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ChangeRecord } from '../models/change-record.model';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  templateUrl: './student-detail.component.html',
  styleUrl: './student-detail.component.css',
})
export class StudentDetailComponent implements OnChanges {
  @Input({ required: true }) studentName!: string;
  @Input({ required: true }) department!: string;
  @Input({ required: true }) marks!: number;

  changeHistory: ChangeRecord[] = [];
  private seq = 1;

  ngOnChanges(changes: SimpleChanges): void {
    const time = new Date().toLocaleTimeString();

    for (const propName of Object.keys(changes)) {
      const change = changes[propName];
      const previousValue =
        change.previousValue === undefined ? 'undefined' : String(change.previousValue);
      const currentValue = String(change.currentValue);

      const entry: ChangeRecord = {
        seq: this.seq++,
        property: propName,
        previousValue,
        currentValue,
        firstChange: change.firstChange,
        time,
      };

      this.changeHistory.unshift(entry);
      if (this.changeHistory.length > 15) {
        this.changeHistory.pop();
      }

      console.log(
        `[ngOnChanges] ${propName}: ${previousValue} -> ${currentValue} (firstChange=${change.firstChange})`
      );
    }
  }

  clearHistory(): void {
    this.changeHistory = [];
  }
}
