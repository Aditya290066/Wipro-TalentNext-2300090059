import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  title = 'Student Management System';
  tagline = 'Day 24 · Exercise 04 — Modular Standalone Components';
}
