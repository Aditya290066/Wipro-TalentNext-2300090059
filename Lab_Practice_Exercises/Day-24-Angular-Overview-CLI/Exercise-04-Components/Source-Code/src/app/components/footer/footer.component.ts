import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  year = 2026;
  course = 'Wipro TalentNext Phase 2 · Day 24 Angular Components';
}
