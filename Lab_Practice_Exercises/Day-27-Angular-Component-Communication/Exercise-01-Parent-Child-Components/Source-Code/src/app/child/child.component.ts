import { Component } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  readonly componentLabel = 'ChildComponent';
  readonly selectorName = '<app-child>';
  readonly sampleNote =
    'This summary panel is owned and rendered by ChildComponent inside ParentComponent.';

  readonly studentCount = 6;
  readonly activeBatch = 'Wipro TalentNext — Angular Batch 2026';
  readonly departments = ['CSE', 'ECE', 'IT', 'MECH'];
}
