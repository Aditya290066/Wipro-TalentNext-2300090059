# Day 05 — Spring Testing and Mocking

**Module:** Backend Development

## Aim

Write isolated JUnit 5, Mockito, and MockMvc tests for Student service and controller layers using an in-memory H2 test database.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, JUnit 5, Mockito, `@MockitoBean`, MockMvc, H2

## Concepts Covered

JUnit 5 assertions, `@BeforeEach`, `@DisplayName`, `assertThrows`, `@Mock`, `@InjectMocks`, `when().thenReturn()`, `verify()`, `@WebMvcTest`, `@SpringBootTest`, `@AutoConfigureMockMvc`, `jsonPath`

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — JUnit Testing | [Exercise-01-JUnit-Testing/](./Exercise-01-JUnit-Testing) | [Source-Code/](./Exercise-01-JUnit-Testing/Source-Code) |
| Exercise 02 — Service Test Cases | [Exercise-02-Service-Test-Cases/](./Exercise-02-Service-Test-Cases) | [Source-Code/](./Exercise-02-Service-Test-Cases/Source-Code) |
| Exercise 03 — Mockito | [Exercise-03-Mockito/](./Exercise-03-Mockito) | [Source-Code/](./Exercise-03-Mockito/Source-Code) |
| Exercise 04 — MockMvc | [Exercise-04-MockMvc/](./Exercise-04-MockMvc) | [Source-Code/](./Exercise-04-MockMvc/Source-Code) |

## Implementation Summary

Uses an isolated H2 in-memory database so production/local MySQL records are never modified. Covers JUnit 5 basics (Ex 01), service CRUD & exception test cases (Ex 02), Mockito unit testing without Spring context (Ex 03), and MockMvc controller/integration testing asserting status codes and JSON payloads (Ex 04).

## Supporting Files

- Postman collection: [`Postman/Day-05-Spring-Testing-Mocking.postman_collection.json`](./Postman/Day-05-Spring-Testing-Mocking.postman_collection.json)

## Output Screenshots

### Exercise 01 — JUnit Testing

#### Output 1 — Exercise 01 — JUnit Testing — Captured Output (Screenshot 2026-12-29 at 9.10.51 PM.png)

![Exercise 01 — JUnit Testing — Captured Output (Screenshot 2026-12-29 at 9.10.51 PM.png)](./Exercise-01-JUnit-Testing/Screenshots/Screenshot%202026-12-29%20at%209.10.51%E2%80%AFPM.png)

#### Output 2 — Exercise 01 — JUnit Testing — Captured Output (Screenshot 2026-12-29 at 9.11.36 PM.png)

![Exercise 01 — JUnit Testing — Captured Output (Screenshot 2026-12-29 at 9.11.36 PM.png)](./Exercise-01-JUnit-Testing/Screenshots/Screenshot%202026-12-29%20at%209.11.36%E2%80%AFPM.png)

### Exercise 02 — Service Test Cases

#### Output 1 — Day 05 Exercise 02 — `StudentServiceTest` Maven output (`Tests run: 8, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)

![Day 05 Exercise 02 — `StudentServiceTest` Maven output (`Tests run: 8, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)](./Exercise-02-Service-Test-Cases/Screenshots/Screenshot%202026-12-29%20at%209.12.44%E2%80%AFPM.png)

## Result

Automated unit and MockMvc test suites are implemented cleanly across four independent projects with captured Maven test screenshots.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (04)](../Day-04-Exception-Handling-REST-Validation/README.md) | [Next Day (06)](../Day-06-OpenAPI-Documentation/README.md)
