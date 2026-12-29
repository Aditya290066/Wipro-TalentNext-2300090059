# Day 03 — Spring Data JPA Advanced Operations

**Module:** Backend Development

## Aim

Implement pagination and sorting, all four JPA entity relationships, and custom JPQL queries using isolated MySQL schemas.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Data JPA, Hibernate, MySQL 9.3.0, Postman

## Concepts Covered

`Pageable`, `PageRequest`, `Page`, `Sort`, `@OneToOne`, `@OneToMany`, `@ManyToOne`, `@ManyToMany`, `@JoinColumn`, `@JoinTable`, JSON recursion prevention, `@Query`, `@Param`, JPQL `JOIN`

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Pagination Sorting | [Exercise-01-Pagination-Sorting/](./Exercise-01-Pagination-Sorting) | [Source-Code/](./Exercise-01-Pagination-Sorting/Source-Code) |
| Exercise 02 — Entity Relationships | [Exercise-02-Entity-Relationships/](./Exercise-02-Entity-Relationships) | [Many-to-Many](./Exercise-02-Entity-Relationships/Many-to-Many/Source-Code), [Many-to-One](./Exercise-02-Entity-Relationships/Many-to-One/Source-Code), [One-to-Many](./Exercise-02-Entity-Relationships/One-to-Many/Source-Code), [One-to-One](./Exercise-02-Entity-Relationships/One-to-One/Source-Code) |
| Exercise 03 — JPQL | [Exercise-03-JPQL/](./Exercise-03-JPQL) | [Source-Code/](./Exercise-03-JPQL/Source-Code) |

## Implementation Summary

Contains six independent Spring Boot Maven projects covering Pagination & Sorting (`wipro_day03_paging`), One-to-One (`Student`–`Address`), One-to-Many (`Department`–`Student`), Many-to-One (`Student`–`Department`), Many-to-Many (`Student`–`Course` via `student_courses`), and custom JPQL queries (`AVG`, `COUNT`, `BETWEEN`, `LIKE`, and `JOIN`).

## Supporting Files

- Database script: [`Database/01-create-schemas.sql`](./Database/01-create-schemas.sql)
- Database script: [`Database/02-verify-foreign-keys-and-joins.sql`](./Database/02-verify-foreign-keys-and-joins.sql)
- Postman collection: [`Postman/Day-03-Advanced-JPA.postman_collection.json`](./Postman/Day-03-Advanced-JPA.postman_collection.json)

## Output Screenshots

### Day 03 Verification Outputs

#### Output 1 — Captured Output 1 (Screenshot 2026-12-29 at 8.57.04 PM.png)

![Captured Output 1 (Screenshot 2026-12-29 at 8.57.04 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%208.57.04%E2%80%AFPM.png)

#### Output 2 — Captured Output 2 (Screenshot 2026-12-29 at 8.57.49 PM.png)

![Captured Output 2 (Screenshot 2026-12-29 at 8.57.49 PM.png)](./Screenshots/Screenshot%202026-12-29%20at%208.57.49%E2%80%AFPM.png)

## Result

All six advanced JPA projects, SQL foreign-key/JOIN scripts, and Postman collections are implemented with two captured screenshots.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (02)](../Day-02-Spring-Data-JPA-Database-Connectivity/README.md) | [Next Day (04)](../Day-04-Exception-Handling-REST-Validation/README.md)
