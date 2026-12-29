# Day 02 — Spring Data JPA and Database Connectivity

**Module:** Backend Development

## Aim

Connect Spring Boot applications to MySQL (`studentdb`) using Spring Data JPA, perform persistent CRUD operations, and expose custom derived query methods.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Data JPA, Hibernate, MySQL 9.3.0, Postman

## Concepts Covered

`@Entity`, `@Id`, `@GeneratedValue`, `JpaRepository`, `save()`, `findAll()`, `findById()`, `deleteById()`, derived query methods, MySQL verification

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — MySQL CRUD | [Exercise-01-MySQL-CRUD/](./Exercise-01-MySQL-CRUD) | [Source-Code/](./Exercise-01-MySQL-CRUD/Source-Code) |
| Exercise 02 — Custom Repository Methods | [Exercise-02-Custom-Repository-Methods/](./Exercise-02-Custom-Repository-Methods) | [Source-Code/](./Exercise-02-Custom-Repository-Methods/Source-Code) |
| Exercise 03 — MySQL Verification | [Exercise-03-MySQL-Verification/](./Exercise-03-MySQL-Verification) | Conceptual / shared project |

## Implementation Summary

Connects Spring Boot to the local `studentdb` MySQL database using environment-variable credentials (`DB_USERNAME`, `DB_PASSWORD`). Exercise 01 provides persistent CRUD, Exercise 02 adds `findByDepartment`, `findByStudentName`, and `findByMarksGreaterThan`, and Exercise 03 provides SQL verification queries (`SHOW DATABASES`, `SHOW TABLES`, `DESC students`, `SELECT * FROM students`).

## Supporting Files

- Database script: [`Database/01-schema.sql`](./Database/01-schema.sql)
- Database script: [`Database/02-sample-data.sql`](./Database/02-sample-data.sql)
- Database script: [`Database/03-verification-queries.sql`](./Database/03-verification-queries.sql)
- Postman collection: [`Postman/Day-02-Spring-Data-JPA.postman_collection.json`](./Postman/Day-02-Spring-Data-JPA.postman_collection.json)

## Output Screenshots

### Day 02 Verification Outputs

#### Output 1 — Captured Output 1 (Screenshot 2026-12-29 at 8.53.37 PM.png)

![Captured Output 1 (Screenshot 2026-12-29 at 8.53.37 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%208.53.37%E2%80%AFPM.png)

#### Output 2 — Captured Output 2 (Screenshot 2026-12-29 at 8.54.00 PM.png)

![Captured Output 2 (Screenshot 2026-12-29 at 8.54.00 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%208.54.00%E2%80%AFPM.png)

## Result

Persistent Student CRUD, derived repository endpoints, and MySQL verification scripts were implemented cleanly with two captured verification screenshots.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (01)](../Day-01-Spring-REST-API-Fundamentals/README.md) | [Next Day (03)](../Day-03-Spring-Data-JPA-Advanced-Operations/README.md)
