# Exercise 04 — Monolith vs Microservices Comparison

## 1. Exercise Title & Overview
**Day 07 — Exercise 04: Monolithic vs Microservices Architecture**  
Provides a structured comparison connecting Day 07's single-JAR monolith with the decomposed services implemented in Day 08 and Day 09.

## 2. Learning Objectives
- Compare monolith and microservices across deployment, scaling, data management, and fault isolation.
- Evaluate real trade-offs (advantages, disadvantages, operational complexity).
- Decide when to start with a modular monolith versus splitting into microservices.

## 3. Problem Statement
Teams frequently adopt microservices prematurely without weighing complexity against benefits. Compare both architectures systematically using our Student Academic Management system as the concrete case study.

## 4. Prerequisites & Software Versions
Understanding of Day 07 (`monolithic-student-app`) and preview of Day 08 (`student-service`, `course-service`, `marks-service`).

## 5. Concepts Covered
- Vertical vs horizontal independent scaling.
- Shared DB vs Database-per-Service.
- Blast radius, fault isolation, and distributed system trade-offs.

## 6. Folder & Project Structure
```text
Exercise-04-Monolith-vs-Microservices/
└── Screenshots/.gitkeep
```

## 7. Key Dependencies (`pom.xml`)
Conceptual comparison exercise — references the Day 07 monolith (`pom.xml`) and Day 08/09 Spring Cloud services.

## 8. Architecture / Request Flow Diagram
```mermaid
flowchart LR
    subgraph M["Day 07: Monolith"]
        MA["Single App JAR (Dept + Student + Course + Marks)"] --> MDB[("Single DB: wipro_day07_monolith")]
    end
    subgraph MS["Day 08/09: Microservices"]
        S1["student-service (8081)"] --> DB1[("wipro_day08_student")]
        S2["course-service (8082)"] --> DB2[("wipro_day08_course")]
        S3["marks-service (8083)"] --> DB3[("wipro_day08_marks")]
    end
```

## 9. Core Code Highlights / Implementation Explanation
| Dimension | Monolithic Architecture (Day 07) | Microservices Architecture (Days 08–09) |
| --- | --- | --- |
| **Architecture** | Single tightly integrated codebase packaged into one JAR (`monolithic-student-app`) | Multiple small, autonomous services (`student-service`, `course-service`, `marks-service`) |
| **Deployment** | Single deployment unit; even a typo fix in `marks` rebuilds and redeploys the whole app | Independent CI/CD pipeline and deployment per service |
| **Scaling** | Must scale the entire application horizontally/vertically, even if only `marks` gets heavy exam-day traffic | Scale only the bottleneck service (e.g., spin up 5 replicas of `marks-service`) |
| **Database Strategy** | Single shared schema (`wipro_day07_monolith`) with SQL foreign keys and JOINs | Database-per-Service (`wipro_day08_student`, `wipro_day08_course`, `wipro_day08_marks`); no cross-DB FKs |
| **Communication** | Fast in-memory Java method calls (`MarksService` → `StudentService`) | Network calls via REST/HTTP (OpenFeign + LoadBalancer in Day 09) or async messaging (Kafka in Day 12) |
| **Fault Isolation** | Poor — an OutOfMemoryError or crash in one module takes down the entire app | Strong — if `course-service` is down, `student-service` stays healthy (plus graceful fallbacks) |
| **Transactions** | Easy local ACID transactions (`@Transactional`) | Eventual consistency / Saga pattern across services |
| **Technology Flexibility** | Locked to one language/runtime/Spring Boot version | Polyglot — each service can pick its own language, framework, or DB engine |
| **Development Speed (Small Team)** | Very fast initially; simple debugging and testing | Slower setup initially; requires service discovery (Eureka), gateways, tracing, and centralized logs |
| **Advantages** | Simple build/test/deploy, low latency, strong consistency, ideal for small teams & MVPs | Independent releases, fine-grained scaling, fault isolation, team autonomy |
| **Disadvantages** | Large coupled codebase over time, risky all-or-nothing deployments, single point of failure | Network latency, partial failures, distributed debugging, higher infra cost |
| **Practical Examples** | Early-stage startups, internal admin portals, Day 07 Student App, Basecamp / Stack Overflow (modular monoliths) | Netflix, Amazon, Uber, Swiggy/Zomato order-payment-delivery platforms, Day 08–12 academic suite |

## 10. Database Schema & Configuration
Day 07 uses one DB (`wipro_day07_monolith`); Day 08 splits into 3 separate MySQL schemas (`wipro_day08_student`, `wipro_day08_course`, `wipro_day08_marks`).

## 11. API Endpoints Table
In a monolith, one host:port serves `/api/departments`, `/api/students`, `/api/courses`, `/api/marks`. In microservices, each service listens on its own port (`8081`, `8082`, `8083`) until unified behind an API Gateway (Day 10).

## 12. Step-by-Step Build & Run Instructions
Review this table alongside the runnable code in Day 07 (`Exercise-01`) and Day 08 (`Exercise-01`).

## 13. Test Cases & Verification Results
Grounded in real executable projects across Days 07–09.

## 14. Sample Requests & Responses
N/A — architectural comparison matrix.

## 15. Troubleshooting & Common Errors
- **Common misconception**: "Microservices are always better." For small teams or simple CRUD apps, a clean modular monolith is often faster, cheaper, and easier to maintain.

## 16. Screenshot Checklist
`Screenshots/.gitkeep` present for optional comparison table screenshot.

## 17. Key Takeaways & Best Practices
Follow the **"Monolith First"** principle: design clean domain boundaries inside a monolith (like Day 07), and extract microservices only when scaling, team autonomy, or release cadence justifies the operational overhead.

## 18. Viva Questions & Answers
1. **Q: Why does a monolith struggle with independent scaling?**  
   *A:* All modules run in one process, so scaling one hot endpoint forces you to replicate every idle module too.
2. **Q: What is the biggest database difference between monoliths and microservices?**  
   *A:* Monoliths share one database with SQL JOINs and FKs; microservices follow Database-per-Service with no shared tables.
3. **Q: When should a team prefer a monolith over microservices?**  
   *A:* For small teams, MVPs, low-traffic internal apps, or domains whose boundaries are not yet well understood.
4. **Q: How does fault isolation differ between the two?**  
   *A:* A fatal error in one module brings down a monolith completely; in microservices, properly isolated failures degrade only the affected service.
5. **Q: What new operational tools become necessary when moving to microservices?**  
   *A:* Service discovery (Eureka), client-side load balancing, API Gateway, circuit breakers (Resilience4j), distributed tracing, and centralized logging.
