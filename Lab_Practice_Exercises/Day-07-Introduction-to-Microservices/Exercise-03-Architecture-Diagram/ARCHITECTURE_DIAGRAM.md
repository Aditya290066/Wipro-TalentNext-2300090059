# Exercise 03 — Architecture Diagram (Monolith Request & Data Flow)

## 1. Exercise Title & Overview
**Day 07 — Exercise 03: Monolithic Architecture & ER Diagrams**  
Visualizes the single-process architecture, layered request flow, and shared relational schema of `wipro_day07_monolith` using valid Mermaid diagrams.

## 2. Learning Objectives
- Draw clear layered architecture diagrams showing Client → Controller → Service → Repository → Database flow.
- Model entity-relationship cardinalities (`1:N`) with an `erDiagram`.
- Contrast single-process in-memory calls with Day 08/09 network calls.

## 3. Problem Statement
Document the runtime architecture and database schema of the Day 07 monolithic Student Management application so any reviewer can trace requests from HTTP entry point to MySQL row.

## 4. Prerequisites & Software Versions
Markdown viewer supporting Mermaid (GitHub, VS Code, IntelliJ), Java `21`, Spring Boot `3.4.5`, MySQL `wipro_day07_monolith`.

## 5. Concepts Covered
- Single deployable artifact (one fat JAR, one embedded Tomcat, one JVM).
- Shared database schema and ACID local transactions.
- Request lifecycle through Spring MVC, Service layer, and Spring Data JPA.

## 6. Folder & Project Structure
```text
Exercise-03-Architecture-Diagram/
└── Screenshots/.gitkeep
```

## 7. Key Dependencies (`pom.xml`)
No extra runtime dependencies; diagrams are documented in Mermaid syntax directly in Markdown.

## 8. Architecture / Request Flow Diagram
### Layered Monolith Architecture (`flowchart TD`)
```mermaid
flowchart TD
    Client["Client (Postman / Browser / curl)"]
    Tomcat["Embedded Tomcat Server (Single JVM - Port 8080 / 8110)"]

    subgraph Monolith["Monolithic Spring Boot Application (monolithic-student-app.jar)"]
        direction TB
        subgraph Web["REST Controller Layer"]
            DC["DepartmentController (/api/departments)"]
            SC["StudentController (/api/students)"]
            CC["CourseController (/api/courses)"]
            MC["MarksController (/api/marks)"]
            GEH["GlobalExceptionHandler (@RestControllerAdvice)"]
        end

        subgraph Biz["Service Layer (Local In-Memory Method Calls)"]
            DS["DepartmentService"]
            SS["StudentService"]
            CS["CourseService"]
            MS["MarksService"]
        end

        subgraph Data["Spring Data JPA Repository Layer"]
            DR["DepartmentRepository"]
            SR["StudentRepository"]
            CR["CourseRepository"]
            MR["MarksRepository"]
        end
    end

    DB[("Single MySQL Database (wipro_day07_monolith)")]

    Client -->|"HTTP / JSON"| Tomcat
    Tomcat --> DC
    Tomcat --> SC
    Tomcat --> CC
    Tomcat --> MC
    DC --> DS
    SC --> SS
    CC --> CS
    MC --> MS
    SS -->|"In-process call"| DS
    MS -->|"In-process call"| SS
    MS -->|"In-process call"| CS
    DS --> DR
    SS --> SR
    CS --> CR
    MS --> MR
    DR -->|"Shared HikariCP Pool"| DB
    SR -->|"Shared HikariCP Pool"| DB
    CR -->|"Shared HikariCP Pool"| DB
    MR -->|"Shared HikariCP Pool"| DB
    Web -.->|"Exception Mapping"| GEH
```

### Shared Relational Schema (`erDiagram`)
```mermaid
erDiagram
    DEPARTMENTS ||--o{ STUDENTS : "has many"
    STUDENTS ||--o{ MARKS : "earns"
    COURSES ||--o{ MARKS : "graded in"

    DEPARTMENTS {
        bigint id PK
        varchar code UK
        varchar name
        varchar head_of_department
    }
    STUDENTS {
        bigint id PK
        varchar roll_number UK
        varchar full_name
        varchar email UK
        int semester
        bigint department_id FK
    }
    COURSES {
        bigint id PK
        varchar course_code UK
        varchar title
        int credits
        varchar instructor
    }
    MARKS {
        bigint id PK
        bigint student_id FK
        bigint course_id FK
        int score
        varchar grade
        varchar exam_type
    }
```

## 9. Core Code Highlights / Implementation Explanation
1. **Single entry point**: `Day07MonolithApplication` boots one Tomcat server exposing all four REST APIs.
2. **In-memory orchestration**: When `POST /api/marks` runs, `MarksService` validates `studentId` and `courseId` via direct Java method calls — zero HTTP serialization overhead.
3. **Single ACID boundary**: `@Transactional` spans across repositories inside one JDBC connection.

## 10. Database Schema & Configuration
Single connection URL in `application.properties`:
`jdbc:mysql://127.0.0.1:3306/wipro_day07_monolith?...`

## 11. API Endpoints Table
| Base Path | Controller | Primary Table |
| --- | --- | --- |
| `/api/departments` | `DepartmentController` | `departments` |
| `/api/students` | `StudentController` | `students` |
| `/api/courses` | `CourseController` | `courses` |
| `/api/marks` | `MarksController` | `marks` |

## 12. Step-by-Step Build & Run Instructions
Open this document in VS Code Markdown Preview (with Mermaid support) or GitHub to view the rendered architecture and ER diagrams.

## 13. Test Cases & Verification Results
Both diagrams reflect the exact live packages, endpoints, tables, and FK columns verified by `MonolithControllerTest` and MySQL `03-verification-queries.sql`.

## 14. Sample Requests & Responses
Trace `POST /api/marks` with `{"studentId":1,"courseId":3,"score":91,"examType":"FINAL"}`:
1. `Tomcat` routes to `MarksController.createMarks`.
2. `MarksService` calls `StudentService.findById(1)` and `CourseService.findById(3)`.
3. `MarksService.calculateGrade(91)` returns `"A+"`.
4. `MarksRepository.save(...)` inserts into `wipro_day07_monolith.marks`.
5. JSON response returns `201 Created` with embedded `student` and `course`.

## 15. Troubleshooting & Common Errors
- **Mermaid syntax errors**: Always quote labels containing parentheses or slashes (e.g., `["Client (Postman / Browser)"]`) and avoid HTML tags inside labels.

## 16. Screenshot Checklist
`Screenshots/.gitkeep` present. Save screenshot as `Screenshots/01-architecture-diagram.png`.

## 17. Key Takeaways & Best Practices
A well-structured modular monolith makes subsequent microservice decomposition (Day 08) straightforward because package boundaries already mirror business domains.

## 18. Viva Questions & Answers
1. **Q: How many JVMs and database schemas are used in the Day 07 monolith?**  
   *A:* One JVM process and one MySQL schema (`wipro_day07_monolith`).
2. **Q: Why is `Marks` connected to both `Students` and `Courses` in the ER diagram?**  
   *A:* Each mark row represents a student's score for a specific course, creating a many-to-one link to both entities.
3. **Q: What happens to all modules if the embedded Tomcat crashes in a monolith?**  
   *A:* All four APIs (`/api/departments`, `/api/students`, `/api/courses`, `/api/marks`) go down together.
4. **Q: What is the advantage of a shared HikariCP connection pool?**  
   *A:* Simple configuration and cross-table ACID transactions within a single database.
5. **Q: Which layer handles validation and exception formatting in this architecture?**  
   *A:* Jakarta Validation triggers on `@Valid` controller parameters, and `GlobalExceptionHandler` formats error JSON centrally.
