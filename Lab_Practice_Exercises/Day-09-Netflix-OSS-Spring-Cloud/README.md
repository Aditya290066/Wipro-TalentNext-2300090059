# Day 09 — Netflix OSS and Spring Cloud

**Module:** Backend Development

## Aim

Configure a Netflix Eureka discovery server, register all three microservices, and implement inter-service calls using OpenFeign and Spring Cloud LoadBalancer.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Cloud 2024.0.1, Eureka, OpenFeign, LoadBalancer, MySQL 9.3.0, Postman

## Concepts Covered

`@EnableEurekaServer` (`8761`), service registration, Eureka dashboard, `@EnableFeignClients`, `@FeignClient`, LoadBalancer, combined REST DTO responses

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Eureka Server | [Exercise-01-Eureka-Server/](./Exercise-01-Eureka-Server) | [Source-Code/](./Exercise-01-Eureka-Server/Source-Code) |
| Exercise 02 — Student Service Registration | [Exercise-02-Student-Service-Registration/](./Exercise-02-Student-Service-Registration) | [Source-Code/](./Exercise-02-Student-Service-Registration/Source-Code) |
| Exercise 03 — Course Service Registration | [Exercise-03-Course-Service-Registration/](./Exercise-03-Course-Service-Registration) | [Source-Code/](./Exercise-03-Course-Service-Registration/Source-Code) |
| Exercise 04 — Marks Service Registration | [Exercise-04-Marks-Service-Registration/](./Exercise-04-Marks-Service-Registration) | [Source-Code/](./Exercise-04-Marks-Service-Registration/Source-Code) |
| Exercise 05 — Eureka Dashboard | [Exercise-05-Eureka-Dashboard/](./Exercise-05-Eureka-Dashboard) | Conceptual / shared project |
| Exercise 06 — OpenFeign LoadBalancer | [Exercise-06-OpenFeign-LoadBalancer/](./Exercise-06-OpenFeign-LoadBalancer) | Conceptual / shared project |

## Implementation Summary

Implements four independent Spring Boot projects (`eureka-server`, `student-service`, `course-service`, `marks-service`) backed by `wipro_day09_*`. Student Service aggregates Student + Courses + Marks via OpenFeign, and Marks Service enriches Marks with Course details.

## Supporting Files

- Database script: [`Database/01-student-db.sql`](./Database/01-student-db.sql)
- Database script: [`Database/02-course-db.sql`](./Database/02-course-db.sql)
- Database script: [`Database/03-marks-db.sql`](./Database/03-marks-db.sql)
- Database script: [`Database/04-verify-all.sql`](./Database/04-verify-all.sql)
- Postman collection: [`Postman/Day-09-Eureka-OpenFeign.postman_collection.json`](./Postman/Day-09-Eureka-OpenFeign.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No day-specific screenshots are currently saved for this day. The image file(s) present in this day's `Screenshots/` folders are identical copies of earlier days' captures (preserved untouched and intentionally **not** embedded here to avoid mislabeling):
> - `Screenshot 2026-12-29 at 9.26.00 PM.png` — matches Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)
> - `Screenshot 2026-12-29 at 9.26.45 PM.png` — matches Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`
>
> Capture and save dedicated screenshots for this day inside the corresponding `Screenshots/` folders before final review.

## Result

Eureka discovery, registration, and OpenFeign inter-service aggregation projects are implemented and backed by SQL scripts and Postman collection.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (08)](../Day-08-Monolith-to-Microservices/README.md) | [Next Day (10)](../Day-10-Spring-Cloud-Gateway/README.md)
