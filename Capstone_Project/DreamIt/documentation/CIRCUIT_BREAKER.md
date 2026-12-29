# DreamIT — Resilience4j Circuit Breaker

## Configuration (`eligibility-service` & `application-service`)
- **Instances:** `studentServiceCB`, `eligibilityCB`, `placementCB`
- **Sliding Window:** `COUNT_BASED`, size `5`, minimum calls `5`
- **Failure Rate Threshold:** `50%`
- **Wait Duration in Open State:** `15s`
- **Permitted Calls in Half-Open State:** `2`

```mermaid
stateDiagram-v2
  [*] --> CLOSED
  CLOSED --> OPEN : Failure rate >= 50% (min 5 calls)
  OPEN --> HALF_OPEN : Wait 15s
  HALF_OPEN --> CLOSED : 2 trial calls succeed
  HALF_OPEN --> OPEN : Trial call fails
```

## Safe Fallback Policy
When `student-service` is down, `eligibility-service` **never** approves or rejects a student with fake data — it returns HTTP `503 Service Unavailable` with a clear message so applications remain safely paused.

## Live Verification Steps
1. Call `GET http://localhost:8085/actuator/circuitbreakers` — confirm `CLOSED`.
2. Stop `student-service`.
3. Send 5 requests to `GET http://localhost:8080/api/eligibility/1/1` (expect HTTP `503`).
4. Check `GET http://localhost:8085/actuator/circuitbreakers` — confirm `OPEN`.
5. Restart `student-service`, wait 15 seconds, call eligibility again — confirm recovery to `CLOSED`.
