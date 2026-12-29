import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  welcomeHeading = 'Welcome to the Angular Student Portal';
  summary =
    'This page is assembled from four focused standalone components: HeaderComponent, HomeComponent, StudentComponent, and FooterComponent.';
  totalEnrolled = 128;
  activeDepartments = 5;
  academicTerm = 'Spring 2026';
}
