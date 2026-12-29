# Wipro TalentNext Phase 2 — Full Stack Development

Individual academic practical submission for **Wipro TalentNext Phase 2**, containing **32 independent day-wise lab modules** under `Lab_Practice_Exercises/` and the **DreamIT University Placement Management System** capstone project under `Capstone_Project/DreamIt/`.

## Student Information

| Field | Details |
| --- | --- |
| **Student Name** | `[Enter Student Name]` |
| **Student ID / Roll Number** | `[Enter Student ID]` |
| **University / College** | `[Enter University Name]` |
| **Track** | Java Full Stack Development (Spring Boot, Microservices, React, Node.js, TypeScript, Angular) |
| **Submission Deadline** | 30 December 2026 |

---

## Technology Stack

- **Backend & Microservices:** Java 21, Maven 3.9+, Spring Boot `3.4.5`, Spring REST, Spring Data JPA, Hibernate, MySQL `9.3.0`, H2 (isolated test database), Spring Cloud `2024.0.1` (Eureka, OpenFeign, LoadBalancer, Gateway, Resilience4J), Spring Boot Actuator, Apache Kafka (KRaft Docker Compose + `spring-kafka`), Springdoc OpenAPI `2.8.6` / Swagger UI, JUnit 5, Mockito, MockMvc, Postman
- **React & Runtime:** Node.js `v22`, npm `10`, React `18.3`, Vite `6`, React Router DOM `6`, Context API, Fetch API
- **TypeScript & Angular:** TypeScript `5.7`, Angular `19.2`, Angular CLI `19.2`, Angular Router, `HttpClient`, Template-Driven & Reactive Forms, Angular Material `19.2`
- **Capstone (DreamIT):** React 19, Vite 6, Tailwind CSS v4, React Router v7, Axios, Recharts, Vitest, plus Spring Boot microservices backend & Docker Compose

---

## Repository Structure

```text
Wipro-TalentNext-Phase-2/
├── README.md
├── Lab_Practice_Exercises/
│   ├── Day-01-Spring-REST-API-Fundamentals/
│   │   ├── README.md
│   │   ├── Exercise-01-REST-CRUD/
│   │   ├── Exercise-02-Postman-Testing/
│   │   ├── Postman/
│   │   └── ScreenShort/
│   ├── Day-02-Spring-Data-JPA-Database-Connectivity/
│   │   ├── README.md
│   │   └── ...
│   ├── ...
│   └── Day-32-Angular-Material-Evaluation/
│       └── README.md
├── Capstone_Project/
│   └── DreamIt/
└── .gitignore
```

---

## Day-Wise Lab Index

> **Screenshot Count Note:** `174` screenshot files are preserved across `Lab_Practice_Exercises/`, representing **`65` unique captured images**. Where a day's folder contains byte-identical copies of an earlier day's screenshot, counts distinguish unique day-specific screenshots from reused files so nothing is mislabeled.

### Module 1 — Backend Development (Days 01–13)

| Day | Lab Topic | Concepts Implemented | Documentation | Screenshots |
| --- | --- | --- | --- | --- |
| Day 01 | Spring REST API Fundamentals | Spring REST, CRUD, HTTP status codes, Postman | [README.md](./Lab_Practice_Exercises/Day-01-Spring-REST-API-Fundamentals/README.md) | 4 |
| Day 02 | Spring Data JPA and Database Connectivity | MySQL, `JpaRepository`, derived queries, SQL checks | [README.md](./Lab_Practice_Exercises/Day-02-Spring-Data-JPA-Database-Connectivity/README.md) | 2 |
| Day 03 | Spring Data JPA Advanced Operations | Pagination, Sorting, 1:1/1:N/N:1/N:M, JPQL | [README.md](./Lab_Practice_Exercises/Day-03-Spring-Data-JPA-Advanced-Operations/README.md) | 2 |
| Day 04 | Exception Handling and REST Validation | Custom exceptions, `@ControllerAdvice`, `@Valid` | [README.md](./Lab_Practice_Exercises/Day-04-Exception-Handling-REST-Validation/README.md) | 4 |
| Day 05 | Spring Testing and Mocking | JUnit 5, Mockito, MockMvc, H2 test DB | [README.md](./Lab_Practice_Exercises/Day-05-Spring-Testing-Mocking/README.md) | 3 unique (5 files) |
| Day 06 | OpenAPI Documentation | Springdoc OpenAPI, annotations, Swagger UI | [README.md](./Lab_Practice_Exercises/Day-06-OpenAPI-Documentation/README.md) | 5 |
| Day 07 | Introduction to Microservices | Monolith, module dependencies, Mermaid, comparison | [README.md](./Lab_Practice_Exercises/Day-07-Introduction-to-Microservices/README.md) | 2 unique (8 files) |
| Day 08 | Monolith to Microservices | 3 services (`8081–8083`), DB-per-service | [README.md](./Lab_Practice_Exercises/Day-08-Monolith-to-Microservices/README.md) | 0 unique (8 reused) |
| Day 09 | Netflix OSS and Spring Cloud | Eureka (`8761`), OpenFeign, LoadBalancer | [README.md](./Lab_Practice_Exercises/Day-09-Netflix-OSS-Spring-Cloud/README.md) | 0 unique (10 reused) |
| Day 10 | Spring Cloud Gateway | API Gateway, `lb://` routes, `RewritePath`, discovery | [README.md](./Lab_Practice_Exercises/Day-10-Spring-Cloud-Gateway/README.md) | 0 unique (8 reused) |
| Day 11 | Resilience4J Circuit Breaker | Resilience4J, fallback, Actuator, state transitions | [README.md](./Lab_Practice_Exercises/Day-11-Resilience4J-Circuit-Breaker/README.md) | 0 unique (10 reused) |
| Day 12 | Apache Kafka | KRaft Kafka, `student-events`, Producer/Consumer | [README.md](./Lab_Practice_Exercises/Day-12-Apache-Kafka/README.md) | 0 unique (14 reused) |
| Day 13 | GenAI and Backend Evaluation | GenAI activities, full 5-service mini-project | [README.md](./Lab_Practice_Exercises/Day-13-GenAI-Backend-Evaluation/README.md) | 0 unique (10 reused) |

### Module 2 — React and Node.js (Days 14–22)

| Day | Lab Topic | Concepts Implemented | Documentation | Screenshots |
| --- | --- | --- | --- | --- |
| Day 14 | React Introduction and Setup | Node/npm, Vite setup, project structure, `Welcome` | [README.md](./Lab_Practice_Exercises/Day-14-React-Introduction-Setup/README.md) | 0 unique (8 reused) |
| Day 15 | React Components and JSX | JSX, reusable components, composition | [README.md](./Lab_Practice_Exercises/Day-15-React-Components-JSX/README.md) | 0 unique (8 reused) |
| Day 16 | React Props and State | Props, `useState` counter, marks calc, search | [README.md](./Lab_Practice_Exercises/Day-16-React-Props-State/README.md) | 4 |
| Day 17 | React Events, Refs and Lifecycle | Events, `useRef`, class lifecycle, `useEffect` | [README.md](./Lab_Practice_Exercises/Day-17-React-Events-Refs-Lifecycle/README.md) | 4 |
| Day 18 | Composable Components and Forms | Controlled/uncontrolled forms, validation | [README.md](./Lab_Practice_Exercises/Day-18-React-Composable-Components-Forms/README.md) | 5 |
| Day 19 | Higher Order Components and Render Props | HOC (`withLogger`), Render Props, comparison | [README.md](./Lab_Practice_Exercises/Day-19-React-HOC-Render-Props/README.md) | 4 |
| Day 20 | Context API and React Router | React Router v6, Context API, demo auth, guards | [README.md](./Lab_Practice_Exercises/Day-20-Context-API-React-Router/README.md) | 5 |
| Day 21 | Routing Transitions and Node.js | Nested/dynamic routes, Node `http`/fs/streams, JSON API | [README.md](./Lab_Practice_Exercises/Day-21-Routing-Transitions-NodeJS/README.md) | 1 unique (6 files) |
| Day 22 | React Backend Integration | React + Spring Boot + MySQL CRUD, CORS, search | [README.md](./Lab_Practice_Exercises/Day-22-React-Backend-Integration/README.md) | 0 unique (4 reused) |

### Module 3 — TypeScript and Angular (Days 23–32)

| Day | Lab Topic | Concepts Implemented | Documentation | Screenshots |
| --- | --- | --- | --- | --- |
| Day 23 | TypeScript Fundamentals | TS types, classes, inheritance, interfaces, arrays | [README.md](./Lab_Practice_Exercises/Day-23-TypeScript-Fundamentals/README.md) | 0 unique (6 reused) |
| Day 24 | Angular Overview and CLI | Angular 19 CLI, structure, standalone components | [README.md](./Lab_Practice_Exercises/Day-24-Angular-Overview-CLI/README.md) | 0 unique (4 reused) |
| Day 25 | Angular Components and Data Binding | Interpolation, property, event, `[(ngModel)]` | [README.md](./Lab_Practice_Exercises/Day-25-Angular-Components-Data-Binding/README.md) | 1 unique (6 files) |
| Day 26 | Angular Directives and Pipes | `@if`/`@for`/`@switch`, `*ngIf`, `ngClass`, pipes | [README.md](./Lab_Practice_Exercises/Day-26-Angular-Directives-Pipes/README.md) | 5 |
| Day 27 | Angular Component Communication | `@Input`, `@Output`, `EventEmitter`, card selection | [README.md](./Lab_Practice_Exercises/Day-27-Angular-Component-Communication/README.md) | 5 |
| Day 28 | Angular Lifecycle Methods | All 8 lifecycle hooks, `SimpleChanges`, cleanup | [README.md](./Lab_Practice_Exercises/Day-28-Angular-Lifecycle/README.md) | 4 unique (5 files) |
| Day 29 | Angular Services and Dependency Injection | `StudentService`, DI, singleton CRUD | [README.md](./Lab_Practice_Exercises/Day-29-Angular-Services-DI/README.md) | 5 |
| Day 30 | Angular Routing and REST Integration | Angular Router, `HttpClient`, MySQL REST API | [README.md](./Lab_Practice_Exercises/Day-30-Angular-Routing-REST-Integration/README.md) | 0 |
| Day 31 | Angular Forms | Template-driven & Reactive forms, validation, MySQL | [README.md](./Lab_Practice_Exercises/Day-31-Angular-Forms/README.md) | 0 |
| Day 32 | Angular Material and Evaluation | Angular Material 19 dashboard, CRUD, dialogs | [README.md](./Lab_Practice_Exercises/Day-32-Angular-Material-Evaluation/README.md) | 0 |

---

## DreamIT Capstone Project

**DreamIT — University Placement Management System** (*Connecting Talent with Opportunities*)

### Project Overview
DreamIT centralizes campus placement workflows for **Students**, **Placement Officers (Admin)**, and **Recruiters** inside a unified, clean web portal backed by structured API service contracts and microservices scaffolding.

### Problem Statement
Campus placement teams frequently coordinate student verification, eligibility checks, company drives, test scores, interviews, and offer reporting across disconnected spreadsheets and email threads. DreamIT brings these workflows into one accessible, auditable portal.

### Implemented Features
- Public landing page and role-based login/registration workflows
- Student profile and academic verification
- Placement drive discovery and automated eligibility evaluation (CGPA, 10th/12th scores, active backlogs, department, graduation year)
- Application lifecycle tracking with visual progress timeline
- Aptitude and technical test results tracking
- Interview scheduling (list and calendar views) and final selection records
- In-app notifications, placement officer analytics charts, and CSV export

### Actual Project Stack & Architecture
- **Frontend (`frontend/`):** React 19, Vite 6, Tailwind CSS v4, React Router DOM v7, Axios, Recharts, Lucide React, React Hot Toast, Vitest
- **Backend (`backend/`):** Maven Spring Boot microservices (`discovery-server`, `api-gateway`, `auth-service`, `student-service`, `company-service`, `placement-service`, `eligibility-service`, `application-service`, `notification-service`)
- **Database (`database/`):** `schema.sql`, `create-databases.sql`, `sample-data.sql`
- **API Testing (`postman/`):** `DreamIT.postman_collection.json`, `DreamIT-Local.postman_environment.json`
- **Infrastructure & Scripts:** `docker-compose.yml`, `docker-compose.dev.yml`, `scripts/`

### Quick Links
- [Capstone_Project/DreamIt/](./Capstone_Project/DreamIt/)
- [DreamIT README](./Capstone_Project/DreamIt/README.md)
- [Frontend](./Capstone_Project/DreamIt/frontend/)
- [Backend Microservices](./Capstone_Project/DreamIt/backend/)
- [Database Scripts](./Capstone_Project/DreamIt/database/)
- [Postman Collection](./Capstone_Project/DreamIt/postman/)
- [Architecture & Documentation](./Capstone_Project/DreamIt/documentation/)

### Application Screenshots

#### Public Landing Page & Login
<table>
  <tr>
    <td align="center" width="50%">
      <strong>Landing Page</strong>
      <br>
      <img src="./Capstone_Project/DreamIt/screenshots/01-landing-page.png" alt="DreamIT Landing Page" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Login Page</strong>
      <br>
      <img src="./Capstone_Project/DreamIt/screenshots/02-login-page.png" alt="DreamIT Login Page" width="100%">
    </td>
  </tr>
</table>

#### Student Portal — Dashboard
![DreamIT Student Dashboard](./Capstone_Project/DreamIt/screenshots/03-student-dashboard.png)

#### Student Portal — Placement Drives & Eligibility
![DreamIT Placement Drives](./Capstone_Project/DreamIt/screenshots/04-student-drives.png)

#### Placement Officer (Admin) Portal — Dashboard
![DreamIT Admin Dashboard](./Capstone_Project/DreamIt/screenshots/05-admin-dashboard.png)

#### Placement Officer (Admin) Portal — Analytics
![DreamIT Admin Analytics](./Capstone_Project/DreamIt/screenshots/06-admin-analytics.png)

#### Recruiter Portal — Dashboard
![DreamIT Recruiter Dashboard](./Capstone_Project/DreamIt/screenshots/07-recruiter-dashboard.png)

---

## Learning Outcomes

- Design, validate, document (OpenAPI/Swagger), and test (JUnit 5, Mockito, MockMvc, Postman) REST APIs with Spring Boot and Spring Data JPA/MySQL.
- Transition monolithic applications into Spring Cloud microservices using Eureka, OpenFeign, LoadBalancer, API Gateway, Resilience4J Circuit Breakers, and Apache Kafka.
- Build modular React 18 applications covering JSX, props, state, hooks, forms, HOC/Render Props, Context API, React Router, and backend API integration.
- Write strict TypeScript programs and build Angular 19 applications using data binding, directives, pipes, component communication, lifecycle hooks, DI services, routing, forms, and Angular Material.

---

## Database Credentials Note

No database passwords or API keys are hardcoded in this repository. MySQL-backed Spring Boot apps read `DB_USERNAME` (default `root`) and `DB_PASSWORD` from environment variables.

```bash
export DB_USERNAME=root
export DB_PASSWORD="your_mysql_password"
```
