# Day 13 — Microservices Architecture & Sequence Diagrams

## System Architecture (`flowchart TD`)

```mermaid
flowchart TD
    Client["Client (Postman / Browser / Swagger UI)"]
    GW["API Gateway (Port 8080 - Spring Cloud Gateway)"]
    EU["Eureka Server (Port 8761 - Service Registry)"]
    ST["Student Service (Port 8081 - OpenFeign + Resilience4J + Kafka Producer)"]
    CO["Course Service (Port 8082)"]
    MK["Marks Service (Port 8083 - Kafka Consumer)"]
    KF["Apache Kafka KRaft (Port 9092 - Topic: student-events)"]
    DB1[("MySQL: wipro_day13_student")]
    DB2[("MySQL: wipro_day13_course")]
    DB3[("MySQL: wipro_day13_marks")]

    Client -->|"HTTP /api/students/**, /api/courses/**, /api/marks/**"| GW
    GW -->|"lb://STUDENT-SERVICE"| ST
    GW -->|"lb://COURSE-SERVICE"| CO
    GW -->|"lb://MARKS-SERVICE"| MK

    GW -.->|"Service Discovery"| EU
    ST -.->|"Register & Discover"| EU
    CO -.->|"Register"| EU
    MK -.->|"Register"| EU

    ST -->|"OpenFeign + @CircuitBreaker"| MK
    ST -->|"OpenFeign + @CircuitBreaker"| CO
    ST -.->|"Async STUDENT_CREATED event"| KF
    KF -.->|"@KafkaListener (group: day13-marks-group)"| MK

    ST --> DB1
    CO --> DB2
    MK --> DB3
```

## Request Sequence — `GET /api/students/1/details` (`sequenceDiagram`)

```mermaid
sequenceDiagram
    actor User
    participant GW as API Gateway (8080)
    participant EU as Eureka (8761)
    participant ST as Student Service (8081)
    participant MK as Marks Service (8083)
    participant CO as Course Service (8082)

    User->>GW: GET /api/students/1/details
    GW->>EU: Resolve STUDENT-SERVICE
    GW->>ST: Forward GET /api/students/1/details
    ST->>ST: Load Student 1 from wipro_day13_student
    ST->>MK: Feign + CircuitBreaker GET /api/marks/student/1
    MK-->>ST: 200 OK [Mark(CS301, 92, A+), Mark(CS302, 85, A)]
    loop For each unique courseId
        ST->>CO: Feign + CircuitBreaker GET /api/courses/{id}
        CO-->>ST: 200 OK CourseDto
    end
    ST-->>GW: 200 OK StudentDetailsResponse
    GW-->>User: 200 OK Combined JSON
```

> **Note:** When Docker Desktop is stopped and Kafka is offline, `student-service` logs a graceful warning on `publish()` while keeping HTTP registration (`201 Created`) healthy, and `marks-service` starts cleanly with `--spring.kafka.listener.auto-startup=false`.
