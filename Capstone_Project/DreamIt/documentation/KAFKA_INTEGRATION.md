# DreamIT — Apache Kafka Event Integration

DreamIT uses **Apache Kafka (KRaft mode)** with the **Transactional Outbox** pattern in `placement-service` and `application-service`. Events are written to `outbox_events` in the same MySQL transaction as domain mutations and published asynchronously by `OutboxPublisher`.

## Topics
- `placement-created`, `placement-activated`, `placement-updated`, `placement-cancelled`
- `application-submitted`, `application-status-updated`
- `test-result-published`
- `interview-scheduled`, `interview-rescheduled`, `interview-cancelled`
- `selection-updated`

## Consumer
- `notification-service` listens with consumer group `dreamit-notification-group`.
- Every message carries a unique `eventId`. `notifications.event_id` has a database `UNIQUE` constraint and `existsByEventId()` check guarantees idempotency.

```mermaid
flowchart LR
  APP["ApplicationService"] -->|"1. Tx commit"| DB[("applications + outbox_events")]
  PUB["OutboxPublisher"] -->|"2. Poll & send"| KAFKA["Apache Kafka (:9092)"]
  KAFKA -->|"3. Consume"| CONS["PlacementEventConsumer"]
  CONS -->|"4. Idempotent insert"| NDB[("dreamit_notification.notifications")]
```
