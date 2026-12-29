# DreamIT — Frontend Architecture

## Design Overview
DreamIT follows a strict layered architecture separating UI presentation, React state contexts, domain service adapters, and the simulated persistence layer. React components never read or write `localStorage` directly for domain data.

## Layer Breakdown
1. **Pages & Layouts (`src/pages`, `src/layouts`)** — Role-specific dashboards sharing reusable `DashboardLayout`, `DataTable`, `Modal` (native `<dialog>`), `StatusBadge`, `StatCard`, and Recharts components.
2. **Routing (`src/routes`)** — `AppRoutes.jsx` defines public, auth, student, admin, and recruiter route trees wrapped in `ProtectedRoute`.
3. **Context State (`src/context`)** —
   - `AuthContext`: Manages simulated login, registration, logout, and safe session persistence.
   - `AppDataContext`: Loads and synchronizes the shared entity store across all three portals.
4. **Service Layer (`src/services`)** — `api.js` creates the centralized Axios client with interceptors. All 8 domain services check `VITE_USE_MOCK_API` and route either to `mockApi` or real REST endpoints.
5. **Mock Store (`src/mocks`)** — Single versioned `localStorage` store (`dreamit_mock_store_v1`) seeded with interconnected entities.

## Future Spring Boot Microservices Integration Diagram

```mermaid
flowchart LR
  UI["DreamIT React Frontend (Vite + Tailwind)"] -->|"Axios + Bearer JWT"| GW["Spring Cloud Gateway (:8080)"]
  GW --> AUTH["AuthService (Spring Security + JWT)"]
  GW --> STU["StudentService"]
  GW --> COMP["CompanyService"]
  GW --> PLACE["PlacementService"]
  GW --> ELIG["EligibilityService"]
  GW --> APP["ApplicationService"]
  GW --> NOTIF["NotificationService"]
  APP -->|"Events"| KAFKA["Apache Kafka"]
  KAFKA --> NOTIF
  GW -.-> EUREKA["Eureka Server"]
  STU --> DB[("MySQL Databases")]
  COMP --> DB
  PLACE --> DB
  APP --> DB
  NOTIF --> DB
```

> **Note:** Spring Boot, JWT, MySQL, Eureka Server, API Gateway, OpenFeign, Apache Kafka, and Resilience4j are **future backend work** and are not included in this frontend repository.
