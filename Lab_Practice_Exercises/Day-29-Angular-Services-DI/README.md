# Day 29 — Angular Services and Dependency Injection

**Module:** TypeScript and Angular

## Aim

Extract student state into a root-provided `StudentService`, inject it across sibling components, and implement full CRUD service methods.

## Technologies Used

Angular 19.2, TypeScript 5.7, HTML, CSS

## Concepts Covered

`@Injectable({ providedIn: 'root' })`, constructor DI, `inject()`, singleton service sharing, `getStudents`, `getStudentById`, `addStudent`, `updateStudent`, `deleteStudent`

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Student Service | [Exercise-01-Student-Service/](./Exercise-01-Student-Service) | [Source-Code/](./Exercise-01-Student-Service/Source-Code) |
| Exercise 02 — Service Data | [Exercise-02-Service-Data/](./Exercise-02-Service-Data) | [Source-Code/](./Exercise-02-Service-Data/Source-Code) |
| Exercise 03 — Dependency Injection | [Exercise-03-Dependency-Injection/](./Exercise-03-Dependency-Injection) | [Source-Code/](./Exercise-03-Dependency-Injection/Source-Code) |
| Exercise 04 — Service Methods | [Exercise-04-Service-Methods/](./Exercise-04-Service-Methods) | [Source-Code/](./Exercise-04-Service-Methods/Source-Code) |
| Exercise 05 — DI CRUD Demo | [Exercise-05-DI-CRUD-Demo/](./Exercise-05-DI-CRUD-Demo) | [Source-Code/](./Exercise-05-DI-CRUD-Demo/Source-Code) |

## Implementation Summary

Five independent Angular 19 apps covering `StudentService` creation (Ex 01), moving data out of components (Ex 02), shared singleton DI between `StudentComponent` and `StudentStatsComponent` (Ex 03), all five CRUD methods (Ex 04), and a full multi-component DI CRUD demo (Ex 05).

## Output Screenshots

### Exercise 01 — Student Service

#### Output 1 — Exercise 01 — Student Service — Captured Output (Screenshot 2026-12-29 at 10.30.18 PM.png)

![Exercise 01 — Student Service — Captured Output (Screenshot 2026-12-29 at 10.30.18 PM.png)](./Exercise-01-Student-Service/Screenshots/Screenshot%202026-12-29%20at%2010.30.18%E2%80%AFPM.png)

### Exercise 02 — Service Data

#### Output 1 — Exercise 02 — Service Data — Captured Output (Screenshot 2026-12-29 at 10.31.01 PM.png)

![Exercise 02 — Service Data — Captured Output (Screenshot 2026-12-29 at 10.31.01 PM.png)](./Exercise-02-Service-Data/Screenshots/Screenshot%202026-12-29%20at%2010.31.01%E2%80%AFPM.png)

### Exercise 03 — Dependency Injection

#### Output 1 — Exercise 03 — Dependency Injection — Captured Output (Screenshot 2026-12-29 at 10.31.39 PM.png)

![Exercise 03 — Dependency Injection — Captured Output (Screenshot 2026-12-29 at 10.31.39 PM.png)](./Exercise-03-Dependency-Injection/Screenshots/Screenshot%202026-12-29%20at%2010.31.39%E2%80%AFPM.png)

### Exercise 04 — Service Methods

#### Output 1 — Exercise 04 — Service Methods — Captured Output (Screenshot 2026-12-29 at 10.32.08 PM.png)

![Exercise 04 — Service Methods — Captured Output (Screenshot 2026-12-29 at 10.32.08 PM.png)](./Exercise-04-Service-Methods/Screenshots/Screenshot%202026-12-29%20at%2010.32.08%E2%80%AFPM.png)

### Exercise 05 — DI CRUD Demo

#### Output 1 — Exercise 05 — DI CRUD Demo — Captured Output (Screenshot 2026-12-29 at 10.32.50 PM.png)

![Exercise 05 — DI CRUD Demo — Captured Output (Screenshot 2026-12-29 at 10.32.50 PM.png)](./Exercise-05-DI-CRUD-Demo/Screenshots/Screenshot%202026-12-29%20at%2010.32.50%E2%80%AFPM.png)

## Result

All five services and DI exercises are implemented cleanly with five unique browser screenshots embedded below.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (28)](../Day-28-Angular-Lifecycle/README.md) | [Next Day (30)](../Day-30-Angular-Routing-REST-Integration/README.md)
