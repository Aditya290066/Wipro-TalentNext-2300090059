# DreamIT — System & Microservices Architecture

```mermaid
flowchart LR
  FE["DreamIT React Frontend (:5173)"] -->|"REST + Bearer JWT"| GW["API Gateway (:8080)"]
  GW -.-> EUR["Eureka Server (:8761)"]
  GW --> AUTH["AuthService (:8081)"]
  GW --> STU["StudentService (:8082)"]
  GW --> COMP["CompanyService (:8083)"]
  GW --> PLACE["PlacementService (:8084)"]
  GW --> ELIG["EligibilityService (:8085)"]
  GW --> APP["ApplicationService + Analytics (:8086)"]
  GW --> NOTIF["NotificationService (:8087)"]

  ELIG -->|"OpenFeign + Resilience4j CB"| STU
  APP -->|"OpenFeign + Resilience4j CB"| ELIG
  APP -->|"OpenFeign + Resilience4j CB"| PLACE
  APP -->|"OpenFeign"| STU
  PLACE -->|"OpenFeign"| COMP
  AUTH -->|"OpenFeign"| STU
  AUTH -->|"OpenFeign"| COMP
  COMP -->|"OpenFeign"| AUTH

  PLACE -->|"Outbox -> Kafka"| KAFKA["Apache Kafka (KRaft :9092)"]
  APP -->|"Outbox -> Kafka"| KAFKA
  KAFKA -->|"dreamit-notification-group"| NOTIF

  AUTH --> DB1[("dreamit_auth")]
  STU --> DB2[("dreamit_student")]
  COMP --> DB3[("dreamit_company")]
  PLACE --> DB4[("dreamit_placement")]
  ELIG --> DB5[("dreamit_eligibility")]
  APP --> DB6[("dreamit_application")]
  NOTIF --> DB7[("dreamit_notification")]
```
