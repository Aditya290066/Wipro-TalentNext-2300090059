# Day 12 — Apache Kafka

**Module:** Backend Development

## Aim

Build event-driven microservice communication using Apache Kafka (KRaft Docker Compose), `KafkaTemplate` producer, and `@KafkaListener` consumer on topic `student-events`.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Kafka, Apache Kafka 3.9.0 (KRaft), Docker Compose, MySQL 9.3.0, JUnit 5, Mockito

## Concepts Covered

KRaft single-node broker (`9092`), `NewTopic` (`student-events`), `KafkaTemplate`, `StudentEvent`, `@KafkaListener`, consumer group `marks-service-group`, idempotent event logging

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Kafka Setup | [Exercise-01-Kafka-Setup/](./Exercise-01-Kafka-Setup) | Conceptual / shared project |
| Exercise 02 — Kafka Topic | [Exercise-02-Kafka-Topic/](./Exercise-02-Kafka-Topic) | Conceptual / shared project |
| Exercise 03 — Kafka Producer | [Exercise-03-Kafka-Producer/](./Exercise-03-Kafka-Producer) | [Source-Code/](./Exercise-03-Kafka-Producer/Source-Code) |
| Exercise 04 — Publish Student Event | [Exercise-04-Publish-Student-Event/](./Exercise-04-Publish-Student-Event) | Conceptual / shared project |
| Exercise 05 — Kafka Consumer | [Exercise-05-Kafka-Consumer/](./Exercise-05-Kafka-Consumer) | [Source-Code/](./Exercise-05-Kafka-Consumer/Source-Code) |
| Exercise 06 — Receive Student Event | [Exercise-06-Receive-Student-Event/](./Exercise-06-Receive-Student-Event) | Conceptual / shared project |
| Exercise 07 — Microservices Integration | [Exercise-07-Microservices-Integration/](./Exercise-07-Microservices-Integration) | Conceptual / shared project |

## Implementation Summary

Provides a ZooKeeper-free KRaft `docker-compose.yml` (`Exercise-01-Kafka-Setup/`), `student-service` Kafka Producer (`Exercise-03-Kafka-Producer/Source-Code/`), and `marks-service` Kafka Consumer (`Exercise-05-Kafka-Consumer/Source-Code/`) persisting `received_events` and auto-creating pending orientation marks. Live broker streaming requires starting Docker Desktop.

## Supporting Files

- Database script: [`Database/01-student-db.sql`](./Database/01-student-db.sql)
- Database script: [`Database/02-marks-db.sql`](./Database/02-marks-db.sql)
- Database script: [`Database/03-verify-all.sql`](./Database/03-verify-all.sql)
- Postman collection: [`Postman/Day-12-Kafka-Student-Events.postman_collection.json`](./Postman/Day-12-Kafka-Student-Events.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No day-specific screenshots are currently saved for this day. The image file(s) present in this day's `Screenshots/` folders are identical copies of earlier days' captures (preserved untouched and intentionally **not** embedded here to avoid mislabeling):
> - `Screenshot 2026-12-29 at 9.26.00 PM.png` — matches Day 07 Exercise 01 — Monolithic Student App Maven test output (`Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`)
> - `Screenshot 2026-12-29 at 9.26.45 PM.png` — matches Day 07 Exercise 01 — `Day07MonolithApplication` Spring Boot startup on port `8110`
>
> Capture and save dedicated screenshots for this day inside the corresponding `Screenshots/` folders before final review.

## Result

Complete KRaft Compose setup, Producer/Consumer services, Mockito unit tests, SQL scripts, and Postman collection are implemented cleanly.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (11)](../Day-11-Resilience4J-Circuit-Breaker/README.md) | [Next Day (13)](../Day-13-GenAI-Backend-Evaluation/README.md)
