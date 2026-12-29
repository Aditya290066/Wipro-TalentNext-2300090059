# Day 11 — Resilience4J Circuit Breaker

**Module:** Backend Development

## Aim

Protect inter-service calls using Resilience4J Circuit Breaker, configure failure thresholds and fallbacks, and inspect `CLOSED`, `OPEN`, and `HALF_OPEN` states via Actuator.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Cloud 2024.0.1, Resilience4J, OpenFeign, Eureka, Actuator, MySQL 9.3.0

## Concepts Covered

`@CircuitBreaker`, fallback methods, `slidingWindowSize`, `failureRateThreshold`, `waitDurationInOpenState`, `/actuator/circuitbreakers`, `/actuator/circuitbreakerevents`, state machine

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Resilience4J Integration | [Exercise-01-Resilience4J-Integration/](./Exercise-01-Resilience4J-Integration) | [Source-Code/](./Exercise-01-Resilience4J-Integration/Source-Code) |
| Exercise 02 — Circuit Breaker Config | [Exercise-02-Circuit-Breaker-Config/](./Exercise-02-Circuit-Breaker-Config) | Conceptual / shared project |
| Exercise 03 — Service Failure | [Exercise-03-Service-Failure/](./Exercise-03-Service-Failure) | Conceptual / shared project |
| Exercise 04 — Fallback Response | [Exercise-04-Fallback-Response/](./Exercise-04-Fallback-Response) | Conceptual / shared project |
| Exercise 05 — Circuit Breaker States | [Exercise-05-Circuit-Breaker-States/](./Exercise-05-Circuit-Breaker-States) | Conceptual / shared project |

## Implementation Summary

Integrates Resilience4J and Actuator into `student-service` (`8081`) calling `course-service` (`8082`) through Eureka (`8761`), configured with `slidingWindowSize=5`, `minimumNumberOfCalls=3`, `failureRateThreshold=50`, `waitDurationInOpenState=10s`, and graceful fallback JSON when Course Service fails.

## Supporting Files

- Database script: [`Database/01-student-db.sql`](./Database/01-student-db.sql)
- Database script: [`Database/02-course-db.sql`](./Database/02-course-db.sql)
- Database script: [`Database/03-verify-all.sql`](./Database/03-verify-all.sql)
- Postman collection: [`Postman/Day-11-Resilience4J.postman_collection.json`](./Postman/Day-11-Resilience4J.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No day-specific screenshots are currently saved for this day. The image file(s) present in this day's `Screenshots/` folders are identical copies of earlier days' captures (preserved untouched and intentionally **not** embedded here to avoid mislabeling):
> - `Screenshot 2026-12-29 at 9.26.00 PM.png` — matches Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)
> - `Screenshot 2026-12-29 at 9.26.45 PM.png` — matches Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`
>
> Capture and save dedicated screenshots for this day inside the corresponding `Screenshots/` folders before final review.

## Result

Circuit breaker integration, fallback handling, Actuator monitoring, SQL scripts, and Postman collection are implemented cleanly.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (10)](../Day-10-Spring-Cloud-Gateway/README.md) | [Next Day (12)](../Day-12-Apache-Kafka/README.md)
