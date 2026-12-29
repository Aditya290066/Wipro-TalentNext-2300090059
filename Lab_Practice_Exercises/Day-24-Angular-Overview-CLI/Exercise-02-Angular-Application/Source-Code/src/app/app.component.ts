import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  portalTitle = 'Student Management System';
  subtitle = 'Day 24 · Exercise 02 — Angular 19 Starter Application';
  angularVersion = '19.2.x';
  typescriptVersion = '5.7.x';
  nodeVersion = '22.21.0';
  cliCommand = 'npx ng serve';
  buildStatus = 'Ready & Running';

  highlights = [
    { label: 'Architecture', value: 'Standalone Components (Default in Angular 19)' },
    { label: 'Builder', value: '@angular/build:application (esbuild / Vite powered)' },
    { label: 'Entry Point', value: 'src/index.html → src/main.ts → AppComponent' },
    { label: 'Styling', value: 'Clean Light Responsive CSS (src/styles.css)' },
  ];
}
