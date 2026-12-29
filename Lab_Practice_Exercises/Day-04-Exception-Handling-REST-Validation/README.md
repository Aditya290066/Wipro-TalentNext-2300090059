# Day 04 — Exception Handling and REST Validation

**Module:** Backend Development

## Aim

Implement custom exceptions, centralized `@ControllerAdvice` / `@RestControllerAdvice` error responses, and Jakarta Bean Validation for Student REST APIs.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Web, Jakarta Bean Validation, MySQL 9.3.0, Postman

## Concepts Covered

`StudentNotFoundException`, `DuplicateStudentException`, `InvalidMarksException`, `@RestControllerAdvice`, `@ExceptionHandler`, structured `ErrorResponse`, `@Valid`, `@NotBlank`, `@Email`, `@Min`, `@Max`

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Custom Exceptions | [Exercise-01-Custom-Exceptions/](./Exercise-01-Custom-Exceptions) | [Source-Code/](./Exercise-01-Custom-Exceptions/Source-Code) |
| Exercise 02 — Global Exception Handling | [Exercise-02-Global-Exception-Handling/](./Exercise-02-Global-Exception-Handling) | [Source-Code/](./Exercise-02-Global-Exception-Handling/Source-Code) |
| Exercise 03 — REST Validation | [Exercise-03-REST-Validation/](./Exercise-03-REST-Validation) | [Source-Code/](./Exercise-03-REST-Validation/Source-Code) |

## Implementation Summary

Progresses across three independent Maven snapshots backed by `wipro_day04_validation`: custom domain exceptions, global exception handling returning structured JSON error payloads (`400`, `404`, `409`), and Bean Validation with field-level messages for empty names, invalid emails, and out-of-range marks (`0–100`).

## Supporting Files

- Database script: [`Database/01-schema.sql`](./Database/01-schema.sql)
- Database script: [`Database/02-sample-data.sql`](./Database/02-sample-data.sql)
- Database script: [`Database/03-verification-queries.sql`](./Database/03-verification-queries.sql)
- Postman collection: [`Postman/Day-04-Exception-Handling-Validation.postman_collection.json`](./Postman/Day-04-Exception-Handling-Validation.postman_collection.json)

## Output Screenshots

### Day 04 Verification Outputs

#### Output 1 — Captured Output 1 (Screenshot 2026-12-29 at 9.01.30 PM.png)

![Captured Output 1 (Screenshot 2026-12-29 at 9.01.30 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%209.01.30%E2%80%AFPM.png)

#### Output 2 — Captured Output 2 (Screenshot 2026-12-29 at 9.02.43 PM.png)

![Captured Output 2 (Screenshot 2026-12-29 at 9.02.43 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%209.02.43%E2%80%AFPM.png)

#### Output 3 — Captured Output 3 (Screenshot 2026-12-29 at 9.04.04 PM.png)

![Captured Output 3 (Screenshot 2026-12-29 at 9.04.04 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%209.04.04%E2%80%AFPM.png)

#### Output 4 — Captured Output 4 (Screenshot 2026-12-29 at 9.05.02 PM.png)

![Captured Output 4 (Screenshot 2026-12-29 at 9.05.02 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%209.05.02%E2%80%AFPM.png)

## Result

Complete validation and exception-handling snapshots with positive and negative Postman scenarios and four captured screenshots.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (03)](../Day-03-Spring-Data-JPA-Advanced-Operations/README.md) | [Next Day (05)](../Day-05-Spring-Testing-Mocking/README.md)
