# Day 06 — OpenAPI Documentation

**Module:** Backend Development

## Aim

Integrate Springdoc OpenAPI 2.8.6 into Student Management REST APIs to publish annotated OpenAPI schemas and interactive Swagger UI documentation.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Springdoc OpenAPI 2.8.6, Swagger UI, MySQL 9.3.0, Postman

## Concepts Covered

`@OpenAPIDefinition`, `@Tag`, `@Operation`, `@Parameter`, `@ApiResponses`, `@ApiResponse`, `@Schema` examples, `/v3/api-docs`, `/swagger-ui/index.html`

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Springdoc Integration | [Exercise-01-Springdoc-Integration/](./Exercise-01-Springdoc-Integration) | [Source-Code/](./Exercise-01-Springdoc-Integration/Source-Code) |
| Exercise 02 — API Documentation | [Exercise-02-API-Documentation/](./Exercise-02-API-Documentation) | [Source-Code/](./Exercise-02-API-Documentation/Source-Code) |
| Exercise 03 — API Descriptions | [Exercise-03-API-Descriptions/](./Exercise-03-API-Descriptions) | [Source-Code/](./Exercise-03-API-Descriptions/Source-Code) |
| Exercise 04 — Swagger UI | [Exercise-04-Swagger-UI/](./Exercise-04-Swagger-UI) | Conceptual / shared project |

## Implementation Summary

Integrates `springdoc-openapi-starter-webmvc-ui:2.8.6` on top of `wipro_day06_openapi` across progressive snapshots covering dependency setup, endpoint tagging/summaries, rich parameter/response/schema descriptions, and live Swagger UI testing.

## Supporting Files

- Database script: [`Database/01-schema.sql`](./Database/01-schema.sql)
- Database script: [`Database/02-sample-data.sql`](./Database/02-sample-data.sql)
- Database script: [`Database/03-verification-queries.sql`](./Database/03-verification-queries.sql)
- Postman collection: [`Postman/Day-06-OpenAPI-Student-API.postman_collection.json`](./Postman/Day-06-OpenAPI-Student-API.postman_collection.json)

## Output Screenshots

### Exercise 01 — Springdoc Integration

#### Output 1 — Exercise 01 — Springdoc Integration — Captured Output (Screenshot 2026-12-29 at 9.16.16 PM.png)

![Exercise 01 — Springdoc Integration — Captured Output (Screenshot 2026-12-29 at 9.16.16 PM.png)](./Exercise-01-Springdoc-Integration/Screenshots/Screenshot%202026-12-29%20at%209.16.16%E2%80%AFPM.png)

#### Output 2 — Exercise 01 — Springdoc Integration — Captured Output (Screenshot 2026-12-29 at 9.17.43 PM.png)

![Exercise 01 — Springdoc Integration — Captured Output (Screenshot 2026-12-29 at 9.17.43 PM.png)](./Exercise-01-Springdoc-Integration/Screenshots/Screenshot%202026-12-29%20at%209.17.43%E2%80%AFPM.png)

### Exercise 02 — API Documentation

#### Output 1 — Exercise 02 — API Documentation — Captured Output (Screenshot 2026-12-29 at 9.19.04 PM.png)

![Exercise 02 — API Documentation — Captured Output (Screenshot 2026-12-29 at 9.19.04 PM.png)](./Exercise-02-API-Documentation/Screenshots/Screenshot%202026-12-29%20at%209.19.04%E2%80%AFPM.png)

#### Output 2 — Exercise 02 — API Documentation — Captured Output (Screenshot 2026-12-29 at 9.20.04 PM.png)

![Exercise 02 — API Documentation — Captured Output (Screenshot 2026-12-29 at 9.20.04 PM.png)](./Exercise-02-API-Documentation/Screenshots/Screenshot%202026-12-29%20at%209.20.04%E2%80%AFPM.png)

### Exercise 03 — API Descriptions

#### Output 1 — Exercise 03 — API Descriptions — Captured Output (Screenshot 2026-12-29 at 9.22.04 PM.png)

![Exercise 03 — API Descriptions — Captured Output (Screenshot 2026-12-29 at 9.22.04 PM.png)](./Exercise-03-API-Descriptions/Screenshots/Screenshot%202026-12-29%20at%209.22.04%E2%80%AFPM.png)

## Result

OpenAPI 3 specification and interactive Swagger UI projects are implemented with five captured screenshots.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (05)](../Day-05-Spring-Testing-Mocking/README.md) | [Next Day (07)](../Day-07-Introduction-to-Microservices/README.md)
