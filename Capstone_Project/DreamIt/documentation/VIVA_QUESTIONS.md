# DreamIT — Capstone Viva Questions & Answers (50+)

1. **What is DreamIT?** A microservices-based University Placement Management System connecting students, placement officers, and recruiters.
2. **Why microservices over a monolith?** Independent deployment, fault isolation, separate database schemas, and clear domain ownership.
3. **Why Java 21 LTS?** Modern language features (records, switch expressions), strong Spring Boot 3.4 support, and long-term stability.
4. **Why Spring Boot 3.4.5 with Spring Cloud 2024.0.1?** Per the official Spring Cloud compatibility matrix, 2024.0.x (Moorgate) aligns with Spring Boot 3.4.x.
5. **What is the role of Eureka Server?** Service registry where microservices register and discover each other dynamically without hardcoded URLs.
6. **What does `lb://student-service` mean in API Gateway?** Load-balanced lookup using Eureka and Spring Cloud LoadBalancer.
7. **Why use Spring Cloud Gateway?** Single entry point handling routing, JWT validation, CORS, and correlation IDs.
8. **Why is API Gateway WebFlux-based?** Non-blocking reactive I/O built on Netty for efficient gateway proxying.
9. **What is `X-Correlation-Id`?** A request UUID propagated across logs to trace calls across microservices.
10. **Why asymmetric RSA-2048 JWT instead of HS256?** Only AuthService holds the private signing key; other services verify signatures using the public JWKS endpoint.
11. **What is `/.well-known/jwks.json`?** Standard JSON Web Key Set endpoint exposing AuthService's public RSA key.
12. **Where is the access token stored in the React frontend?** In JavaScript memory (`src/services/api.js`), never `localStorage`, reducing XSS exposure.
13. **Where is the refresh token stored?** As an `HttpOnly`, `SameSite=Lax` cookie, SHA-256 hashed in `dreamit_auth.refresh_tokens`.
14. **Why rotate refresh tokens?** Invalidating the old token on every refresh limits replay attacks.
15. **Why BCrypt for passwords?** Adaptive salted hashing resistant to brute-force and rainbow-table attacks.
16. **Can a public user register as ADMIN?** No; only student and pending recruiter registrations are public.
17. **What happens if a pending recruiter tries to log in?** AuthService returns HTTP `403 Forbidden`.
18. **How does CompanyService notify AuthService after approval?** Via OpenFeign `PUT /internal/users/{id}/status` with `X-Internal-Secret`.
19. **Why block `/internal/**` at API Gateway?** Prevent external callers from bypassing JWT auth and calling internal endpoints.
20. **What is Database-per-Service?** Each microservice owns its own MySQL schema; no cross-database SQL joins are allowed.
21. **Why Flyway migrations?** Versioned, reproducible schema evolution with `ddl-auto=validate`.
22. **Why `BigDecimal` for CGPA and package LPA?** Avoids binary floating-point rounding inaccuracies in money and grade thresholds.
23. **How is the 7.0 CGPA cutoff enforced?** Inclusively (`cgpa.compareTo(minCgpa) >= 0`) inside `EligibilityEvaluationService` on the backend.
24. **Why must backend re-check eligibility on `POST /api/applications`?** Frontend checks are only UX hints; server-side enforcement prevents tampering.
25. **How are duplicate applications prevented under concurrency?** Database `UNIQUE (student_id, drive_id)` constraint in `dreamit_application.applications`.
26. **What happens if a student edits their academic details?** Verification status resets to `PENDING` until an admin re-verifies.
27. **How are PDF resumes secured?** Validated for `application/pdf`, 5 MB limit, stored with UUID filenames, path-traversal checked.
28. **Why does DreamIT use OpenFeign?** Declarative REST clients integrated with Eureka discovery and load balancing.
29. **What is a Circuit Breaker?** Resilience pattern preventing cascading failures when a downstream service is slow or down.
30. **What are the 3 Resilience4j states?** `CLOSED`, `OPEN`, and `HALF_OPEN`.
31. **What are DreamIT's circuit breaker thresholds?** `COUNT_BASED` window of 5, minimum 5 calls, 50% failure rate, 15s wait in OPEN, 2 half-open trial calls.
32. **What happens when `student-service` goes down during eligibility check?** Circuit breaker fallback returns HTTP `503 Service Unavailable` — never fabricated data.
33. **Why use Apache Kafka in KRaft mode?** Event-driven decoupling without requiring a separate ZooKeeper cluster.
34. **What is the Transactional Outbox pattern?** Writing events to `outbox_events` in the same DB transaction as business data, then publishing reliably asynchronously.
35. **Which Kafka topics does DreamIT use?** `placement-created/activated/updated/cancelled`, `application-submitted/status-updated`, `test-result-published`, `interview-scheduled/rescheduled/cancelled`, `selection-updated`.
36. **How does NotificationService stay idempotent?** Checking `existsByEventId()` and enforcing `UNIQUE (event_id)` in MySQL.
37. **How is placement percentage calculated?** Unique placed students (from published `SELECTED` records) divided by total students — never double-counting multiple offers.
38. **How is division-by-zero avoided in analytics?** Guarding `totalStudents == 0` and returning `0.0`.
39. **Why keep analytics inside `ApplicationService`?** Avoids creating an unnecessary eighth microservice when selection data already lives there.
40. **How does Axios prevent infinite refresh loops?** Marking retried requests with `_retry = true` and sharing a single-flight `refreshPromise`.
41. **Does the frontend silently fall back to mock data if backend fails?** No; when `VITE_USE_MOCK_API=false`, real HTTP errors are surfaced directly to the user.
42. **What is `@RestControllerAdvice`?** Centralized global exception handler turning exceptions into consistent JSON error payloads without stack traces.
43. **Why Jakarta Bean Validation (`@Valid`)?** Declarative input constraint checking before business logic executes.
44. **What does Spring Boot Actuator expose?** Health, info, metrics, and Resilience4j circuit breaker state/events.
45. **Why multi-stage Docker builds?** Smaller, safer runtime images containing only JRE 21 and the packaged JAR running as a non-root user.
46. **What is `springdoc-openapi`?** Generates interactive Swagger UI and OpenAPI 3 documentation from controllers and DTOs.
47. **What are `GET`, `POST`, `PUT`, `DELETE` mapped to in REST?** Read, Create, Update, Delete/Archive.
48. **What HTTP status code does duplicate application return?** `409 Conflict`.
49. **What HTTP status code does an ineligible application return?** `422 Unprocessable Entity`.
50. **What HTTP status code does an unauthenticated request return?** `401 Unauthorized`.
51. **What HTTP status code does a role violation return?** `403 Forbidden`.
52. **Why should secrets never be committed to Git?** Exposing passwords or RSA private keys compromises authentication; `.gitignore` blocks `.env`, `*.pem`, `*.key`.
