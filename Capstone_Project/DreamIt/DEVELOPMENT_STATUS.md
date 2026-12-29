# DreamIT — Development Status

**Updated:** 2026-12-25  
**Target Stack:** Java 21 LTS, Spring Boot `3.4.5`, Spring Cloud `2024.0.1`, MySQL 8.x, Apache Kafka (KRaft), Resilience4j, Flyway, springdoc-openapi `2.8.6`, React 19 + Vite 6 + Tailwind CSS v4.

## Environment Inspection Summary
| Tool | Detected Status | Notes |
| --- | --- | --- |
| OS / Arch | macOS (Darwin 27.2.0) `arm64` | Apple Silicon |
| Java | Default `java` 23.0.1; **`openjdk@21` (21.0.8)** installed at `/opt/homebrew/opt/openjdk@21` | Maven builds run with `JAVA_HOME=/opt/homebrew/opt/openjdk@21` |
| Maven | Apache Maven `3.9.11` | Spring Boot `3.4.5` + Spring Cloud `2024.0.1` already cached in `~/.m2` |
| Docker / Compose | **Not installed** (`docker: command not found`) | Dockerfiles & Compose manifests created; runtime Docker execution blocked on this host |
| MySQL | Client `5.7.24` + Homebrew `mysql` / `mysql@9.3` binaries installed | Not currently listening on `3306` |
| Apache Kafka | Not installed locally | Configured via Docker Compose (`apache/kafka:3.9.0` KRaft mode) |
| Node / npm | `v22.21.0` / `10.9.4` | Existing DreamIT frontend built & tested |
| Git | `2.50.1` | Repo not yet initialized in workspace root |
| Port `8080` | **Occupied by PID 823** (unrelated Java process) | API Gateway port is configurable via `GATEWAY_PORT`; unrelated process NOT terminated |
| Port `5173` | DreamIT Vite dev server | Active |

## Compatibility Matrix Decision
- Selected **Spring Boot `3.4.5`** with **Spring Cloud `2024.0.1`** (officially compatible Moorgate train, pre-cached locally in `~/.m2`) and **Java 21**.
- Selected **Spring Security OAuth2 Resource Server + Nimbus RSA-2048 JWT** (managed by Spring Boot BOM — zero version drift).

## Phase Checklist
- [x] Phase 0 — Environment inspection & existing frontend API contract analysis
- [x] Phase 1 — Backend parent POM, Docker Compose, Flyway SQL, database scripts
- [x] Phase 2 — Eureka `discovery-server` (8761) & Spring Cloud `api-gateway` (8080)
- [x] Phase 3 — `auth-service` (8081) with BCrypt, RSA JWT, refresh token rotation, HttpOnly cookie
- [x] Phase 4 — `student-service` (8082), `company-service` (8083), `placement-service` (8084)
- [x] Phase 5 — `eligibility-service` (8085), `application-service` (8086) + Analytics, `notification-service` (8087)
- [x] Phase 6 — OpenFeign, internal service auth, Resilience4j circuit breakers, Kafka + transactional outbox
- [x] Phase 7 — Frontend integration (`VITE_USE_MOCK_API=false`, in-memory JWT + refresh cookie, zero silent fallback)
- [x] Phase 8 — Unit tests compiled & passed (`mvn test`: 10/10 modules SUCCESS, `npm run test`: 17/17 passed, `npm run build`: SUCCESS)
- [x] Phase 9 — SQL scripts, Postman collection, scripts, diagrams, documentation

## Remaining Runtime Blockers (Host Environment)
- Docker / Docker Compose is not installed on this MacBook (`docker: command not found`), so live container boot, MySQL/Kafka runtime verification, and live Resilience4j `OPEN`/`HALF_OPEN`/`CLOSED` demonstrations were not executed here.
- Port `8080` is currently occupied by unrelated PID `823`; pass `GATEWAY_PORT=8095` or stop PID `823` when running locally.
- Note: Frontend `studentService`..`analyticsService` endpoint paths align with the backend API Gateway routes; individual response-shape adapters should be verified live once MySQL & Kafka containers are running.
