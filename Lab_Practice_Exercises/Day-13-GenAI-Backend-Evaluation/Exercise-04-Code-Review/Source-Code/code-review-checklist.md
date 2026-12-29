# Day 13 — Exercise 04: Code Review Checklist & Findings

| # | Severity | Issue Found in `BeforeStudentService` | Risk / Why It Matters | Remediation Applied in Exercise 05 |
| --- | --- | --- | --- | --- |
| 1 | High | Field injection (`@Autowired StudentRepository repo`) | Hides dependencies, prevents immutability, complicates unit testing without Spring context. | Replaced with constructor injection and `private final` fields. |
| 2 | High | Exposes raw JPA `Student` `@Entity` | Couples REST contract to DB schema, risks accidental exposure of internal fields. | Introduced Java `record` DTOs: `StudentRequest` & `StudentResponse`. |
| 3 | High | Unsafe `findById(id).get()` | Throws `NoSuchElementException` → HTTP `500` on missing resource. | Uses `.orElseThrow(() -> new StudentNotFoundException(...))` mapped to `404`. |
| 4 | Medium | Missing `@Transactional` annotations | No explicit transaction demarcation or read-only Hibernate optimization. | Added `@Transactional(readOnly = true)` on reads and `@Transactional` on writes. |
| 5 | High | No email normalization or duplicate validation | Allows case-variant duplicates or unhandled `DataIntegrityViolationException` (`500`). | Added `trim().toLowerCase()` + `existsByEmailIgnoreCase` throwing `DuplicateStudentException` (`409`). |
| 6 | Low | Zero logging | Impossible to trace registrations/deletions or debug production incidents. | Added SLF4J `Logger` with structured `id`/`email` fields (no secrets/passwords). |
| 7 | High | Catch-all `throw new RuntimeException("err")` | Destroys stack trace, hides real failure cause, returns meaningless message. | Removed broad catch; handled specific exceptions centrally via `@RestControllerAdvice`. |
| 8 | Medium | `deleteById(id)` without existence check | Silent success on invalid ID violates REST `404` semantics. | Added `if (!existsById(id)) throw StudentNotFoundException`. |

Verified implementation: [`../../Exercise-05-Backend-Mini-Project/Source-Code/student-service/src/main/java/com/wipro/day13/student/service/StudentService.java`](../../Exercise-05-Backend-Mini-Project/Source-Code/student-service/src/main/java/com/wipro/day13/student/service/StudentService.java).
