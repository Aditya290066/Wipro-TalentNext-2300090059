import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Student } from './models/student.model';
import { StudentService } from './services/student.service';
import { StudentDialogComponent } from './dialogs/student-dialog/student-dialog.component';
import { ConfirmDialogComponent } from './dialogs/confirm-dialog/confirm-dialog.component';

type ActiveSection = 'dashboard' | 'students' | 'about';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatCardModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, AfterViewInit {
  private readonly studentService = inject(StudentService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly apiUrl = this.studentService.apiUrl;
  readonly displayedColumns = ['id', 'name', 'email', 'department', 'marks', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<Student>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  activeSection: ActiveSection = 'dashboard';
  sidenavOpened = true;
  searchKeyword = '';
  loading = false;
  errorMessage = '';
  allStudents: Student[] = [];

  ngOnInit(): void {
    this.loadStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  get totalCount(): number {
    return this.allStudents.length;
  }

  get activeCount(): number {
    return this.allStudents.filter((s) => s.status === 'Active').length;
  }

  get averageMarks(): number {
    if (!this.allStudents.length) {
      return 0;
    }
    const total = this.allStudents.reduce((sum, s) => sum + s.marks, 0);
    return Math.round((total / this.allStudents.length) * 10) / 10;
  }

  get departmentCount(): number {
    return new Set(this.allStudents.map((s) => s.department)).size;
  }

  setSection(section: ActiveSection): void {
    this.activeSection = section;
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';
    this.searchKeyword = '';
    this.studentService.getAll().subscribe({
      next: (rows) => {
        this.allStudents = rows;
        this.dataSource.data = rows;
        this.attachTableHelpers();
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  applyServerSearch(): void {
    const keyword = this.searchKeyword.trim();
    if (!keyword) {
      this.loadStudents();
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.studentService.search(keyword).subscribe({
      next: (rows) => {
        this.dataSource.data = rows;
        this.attachTableHelpers();
        if (this.paginator) {
          this.paginator.firstPage();
        }
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  clearSearch(): void {
    this.searchKeyword = '';
    this.loadStudents();
  }

  openAddDialog(): void {
    const ref = this.dialog.open(StudentDialogComponent, {
      width: '520px',
      data: { mode: 'add' }
    });
    ref.afterClosed().subscribe((result: Student | null) => {
      if (!result) {
        return;
      }
      this.loading = true;
      this.studentService.create(result).subscribe({
        next: (saved) => {
          this.snackBar.open(`Added "${saved.name}" (#${saved.id})`, 'OK', { duration: 3000 });
          this.loadStudents();
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
          this.snackBar.open(err.message, 'Dismiss', { duration: 5000 });
          this.loading = false;
        }
      });
    });
  }

  openEditDialog(student: Student): void {
    const ref = this.dialog.open(StudentDialogComponent, {
      width: '520px',
      data: { mode: 'edit', student }
    });
    ref.afterClosed().subscribe((result: Student | null) => {
      if (!result || !student.id) {
        return;
      }
      this.loading = true;
      this.studentService.update(student.id, result).subscribe({
        next: (updated) => {
          this.snackBar.open(`Updated "${updated.name}"`, 'OK', { duration: 3000 });
          this.loadStudents();
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
          this.snackBar.open(err.message, 'Dismiss', { duration: 5000 });
          this.loading = false;
        }
      });
    });
  }

  openDeleteDialog(student: Student): void {
    if (!student.id) {
      return;
    }
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Confirm Delete',
        message: `Are you sure you want to delete "${student.name}" (#${student.id}) from MySQL? This action cannot be undone.`,
        confirmText: 'Delete Student'
      }
    });
    ref.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed || !student.id) {
        return;
      }
      this.loading = true;
      this.studentService.delete(student.id).subscribe({
        next: () => {
          this.snackBar.open(`Deleted "${student.name}"`, 'OK', { duration: 3000 });
          this.loadStudents();
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
          this.snackBar.open(err.message, 'Dismiss', { duration: 5000 });
          this.loading = false;
        }
      });
    });
  }

  private attachTableHelpers(): void {
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }
}
