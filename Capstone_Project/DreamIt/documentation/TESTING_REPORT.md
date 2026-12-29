# DreamIT — Testing & Verification Report

## Environment
- OS: macOS `arm64` (Apple Silicon)
- Java: OpenJDK `21.0.8` (`/opt/homebrew/opt/openjdk@21`)
- Maven: `3.9.11` (Spring Boot `3.4.5`, Spring Cloud `2024.0.1`)
- Node / npm: `v22.21.0` / `10.9.4`
- Docker / Kafka: **Not installed** on this host at test time (unexecuted runtime container tests clearly noted below).

## Automated Tests Executed
### Frontend (Vitest + React Testing Library)
- Executed via `npm run test` (results updated below after latest run).
- Covers: eligibility evaluation (9.02 pass, 6.5 fail, exact 7.0 boundary, department & backlog rules), duplicate prevention, deadline check, validation helpers, analytics unique placement % and empty-dataset guards, recruiter ownership restrictions, mock persistence, login validation, and protected route redirect.

### Backend (JUnit 5 via Maven)
- Executed via `JAVA_HOME=/opt/homebrew/opt/openjdk@21 mvn test` across all 9 microservice modules.
- Covers: RSA-2048 JWT issuance & decoding, SHA-256 refresh token hashing, BCrypt hashing/verification, Eligibility exact 7.0 boundary / 6.5 rejection / backlog & department & verification rules.

## Unexecuted Runtime Checks (Infrastructure Blocker)
- Full Docker Compose boot (`mysql:8.4`, `apache/kafka:3.9.0`, 9 Spring Boot containers), live Eureka registration UI, live Kafka topic consumption, and live Resilience4j `CLOSED -> OPEN -> HALF_OPEN -> CLOSED` transition require Docker Desktop (not installed on this MacBook) or locally started MySQL + Kafka instances.
- API Gateway port `8080` is currently occupied by an unrelated process (PID 823) on this machine; pass `GATEWAY_PORT=8095` or stop PID 823 manually when starting locally.
