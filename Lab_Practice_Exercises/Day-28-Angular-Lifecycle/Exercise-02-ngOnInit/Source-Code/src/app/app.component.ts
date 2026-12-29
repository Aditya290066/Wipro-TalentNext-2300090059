import { Component } from '@angular/core';
import { StudentLoaderComponent } from './student-loader/student-loader.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentLoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'ngOnInit() Lifecycle Hook';
  readonly batchCode = 'WTN-ANG-2026';
}
