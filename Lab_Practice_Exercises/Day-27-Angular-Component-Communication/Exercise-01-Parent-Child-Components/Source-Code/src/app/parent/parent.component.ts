import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css',
})
export class ParentComponent {
  readonly componentLabel = 'ParentComponent';
  readonly selectorName = '<app-parent>';
  readonly portalHeading = 'Student Management Portal';
  showChild = true;

  toggleChild(): void {
    this.showChild = !this.showChild;
  }
}
