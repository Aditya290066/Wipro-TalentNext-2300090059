# Day 10 — Spring Cloud Gateway

**Module:** Backend Development

## Aim

Create a unified API Gateway (`8080`) with explicit path routing, path rewriting, Eureka discovery-based routing, and direct vs. gateway testing.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Cloud 2024.0.1, Spring Cloud Gateway, Eureka, MySQL 9.3.0, Postman

## Concepts Covered

`lb://` routing, `RewritePath` filters, custom `GatewayLoggingFilter` header (`X-Gateway-Service`), `discovery.locator.enabled=true`, direct vs. gateway access

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — API Gateway | [Exercise-01-API-Gateway/](./Exercise-01-API-Gateway) | [Source-Code/](./Exercise-01-API-Gateway/Source-Code) |
| Exercise 02 — Routing Configuration | [Exercise-02-Routing-Configuration/](./Exercise-02-Routing-Configuration) | Conceptual / shared project |
| Exercise 03 — Gateway Requests | [Exercise-03-Gateway-Requests/](./Exercise-03-Gateway-Requests) | Conceptual / shared project |
| Exercise 04 — Discovery Routing | [Exercise-04-Discovery-Routing/](./Exercise-04-Discovery-Routing) | Conceptual / shared project |
| Exercise 05 — Direct vs Gateway | [Exercise-05-Direct-vs-Gateway/](./Exercise-05-Direct-vs-Gateway) | Conceptual / shared project |

## Implementation Summary

Hosts five independent Maven projects (`eureka-server`, `api-gateway`, `student-service`, `course-service`, `marks-service`) under `Exercise-01-API-Gateway/Source-Code/`, routing `/api/students/**`, `/api/courses/**`, and `/api/marks/**` with separate direct-access and gateway-access Postman collections.

## Supporting Files

- Database script: [`Database/01-student-db.sql`](./Database/01-student-db.sql)
- Database script: [`Database/02-course-db.sql`](./Database/02-course-db.sql)
- Database script: [`Database/03-marks-db.sql`](./Database/03-marks-db.sql)
- Database script: [`Database/04-verify-all.sql`](./Database/04-verify-all.sql)
- Postman collection: [`Postman/Day-10-Direct-Access.postman_collection.json`](./Postman/Day-10-Direct-Access.postman_collection.json)
- Postman collection: [`Postman/Day-10-Gateway-Access.postman_collection.json`](./Postman/Day-10-Gateway-Access.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No day-specific screenshots are currently saved for this day. The image file(s) present in this day's `Screenshots/` folders are identical copies of earlier days' captures (preserved untouched and intentionally **not** embedded here to avoid mislabeling):
> - `Screenshot 2026-12-29 at 9.26.00 PM.png` — matches Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)
> - `Screenshot 2026-12-29 at 9.26.45 PM.png` — matches Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`
>
> Capture and save dedicated screenshots for this day inside the corresponding `Screenshots/` folders before final review.

## Result

API Gateway routing, discovery locator, SQL scripts, and dual Postman collections are implemented cleanly.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (09)](../Day-09-Netflix-OSS-Spring-Cloud/README.md) | [Next Day (11)](../Day-11-Resilience4J-Circuit-Breaker/README.md)
