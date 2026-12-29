import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { StudentDetailComponent } from './pages/student-detail/student-detail.component';
import { AddStudentComponent } from './pages/add-student/add-student.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Home · Student Portal' },
  { path: 'students', component: StudentListComponent, title: 'Students · Student Portal' },
  { path: 'students/:id', component: StudentDetailComponent, title: 'Student Details · Student Portal' },
  { path: 'add-student', component: AddStudentComponent, title: 'Add Student · Student Portal' },
  { path: '**', component: NotFoundComponent, title: 'Page Not Found · Student Portal' }
];
