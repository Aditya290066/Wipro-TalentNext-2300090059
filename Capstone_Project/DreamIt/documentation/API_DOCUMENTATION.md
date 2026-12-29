# DreamIT — Complete API Documentation Summary

All public requests route through **API Gateway** (`http://localhost:${GATEWAY_PORT:-8080}`).

- **AuthService (`/api/auth`):** `POST /login`, `POST /register/student`, `POST /register/recruiter`, `POST /refresh`, `POST /logout`, `GET /me`, `PUT /change-password`
- **StudentService (`/api/students`):** `GET /`, `GET /me`, `GET /{id}`, `POST /`, `PUT /{id}`, `DELETE /{id}`, `GET /{id}/academics`, `PUT /{id}/academics`, `PUT /{id}/verify`, `POST /{id}/resume`, `GET /{id}/resume`
- **CompanyService (`/api/companies`):** `GET /`, `GET /{id}`, `POST /`, `PUT /{id}`, `DELETE /{id}`, `GET /recruiters/me`, `GET /recruiters/pending`, `PUT /recruiters/{id}/approval`
- **PlacementService (`/api/placements`):** `GET /`, `GET /active`, `GET /{id}`, `GET /company/{companyId}`, `POST /`, `PUT /{id}`, `PUT /{id}/status`, `DELETE /{id}`
- **EligibilityService (`/api/eligibility`):** `POST /criteria`, `PUT /criteria/{id}`, `GET /criteria/drive/{driveId}`, `GET /{studentId}/{driveId}`, `GET /drive/{driveId}/students`
- **ApplicationService (`/api/applications`):** `POST /`, `GET /`, `GET /student/{studentId}`, `GET /drive/{driveId}`, `GET /{id}/history`, `PUT /{id}/status`, `PUT /{id}/withdraw`, `GET/POST /test-results`, `GET/POST /interviews`, `PUT /interviews/{id}/complete`, `GET/POST /selection-results`
- **Analytics (`/api/analytics`):** `GET /overview`, `GET /departments`, `GET /companies`, `GET /placement-trends`
- **NotificationService (`/api/notifications`):** `GET /`, `GET /unread-count`, `PUT /{id}/read`, `PUT /read-all`

See `postman/DreamIT.postman_collection.json` for ready-to-run requests and assertions.
