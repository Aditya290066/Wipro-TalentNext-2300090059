# DreamIT — Microservices Communication & Security

- **External Entry Point:** React frontend communicates exclusively with `api-gateway` (`lb://` Eureka routes).
- **Synchronous Calls:** OpenFeign clients using Eureka service names (`student-service`, `company-service`, `placement-service`, `eligibility-service`, `auth-service`).
- **Internal Auth:** Internal endpoints (`/internal/**`) are blocked at the API Gateway (`denyAll()`) and protected inside each service by the shared `X-Internal-Secret` header (`DREAMIT_INTERNAL_SECRET`).
- **Asynchronous Calls:** Apache Kafka events via Transactional Outbox (`outbox_events` table).
- **Correlation Tracking:** `CorrelationIdFilter` generates/propagates `X-Correlation-Id` without logging JWT tokens or passwords.
