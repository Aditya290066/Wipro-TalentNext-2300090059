# DreamIT — Proposed Frontend API Contract

> These REST endpoints are **proposed contracts** for future Spring Boot microservices integration through Spring Cloud Gateway (`VITE_API_BASE_URL=http://localhost:8080`). They are currently simulated in `src/mocks/mockApi.js`.

## Authentication Expectations
- Header: `Authorization: Bearer <jwt-token>` (attached by the Axios request interceptor in `src/services/api.js` when `dreamit_jwt_token` is present in `sessionStorage`).
- Standard Error Response:
```json
{
  "timestamp": "2026-12-25T10:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Human-readable validation or domain error message."
}
```
- Handled HTTP Status Codes: `400`, `401`, `403`, `404`, `409`, `500`, `503`.

## Pagination Format (Proposed)
```json
{
  "content": [],
  "page": 0,
  "size": 10,
  "totalElements": 30,
  "totalPages": 3
}
```

## Endpoints by Microservice

### 1. AuthService (`authService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/login` | Authenticate user and return user profile + JWT |
| POST | `/api/auth/register/student` | Register a new student account |
| POST | `/api/auth/register/recruiter` | Register a recruiter (starts `Pending` approval) |
| GET | `/api/auth/me` | Return current authenticated user profile |

**POST `/api/auth/login` Request:**
```json
{ "email": "student@dreamit.com", "password": "********" }
```

### 2. StudentService (`studentService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/students` | List students (filter by department, year, verification, placementStatus) |
| GET | `/api/students/{id}` | Fetch single student profile |
| POST | `/api/students` | Admin: create student record |
| PUT | `/api/students/{id}` | Update student personal/professional profile |
| DELETE | `/api/students/{id}` | Admin: delete student |
| GET | `/api/students/{id}/academics` | Fetch academic details |
| PUT | `/api/students/{id}/academics` | Update academic details (resets verification to `Pending`) |
| PUT | `/api/students/{id}/verify` | Admin: verify/reject academic record |

### 3. CompanyService (`companyService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/companies` | List all companies |
| GET | `/api/companies/{id}` | Fetch company details |
| POST | `/api/companies` | Register company |
| PUT | `/api/companies/{id}` | Update company info |
| DELETE | `/api/companies/{id}` | Delete company (409 Conflict if active drives exist) |
| GET | `/api/companies/recruiters/pending` | List recruiter approvals |
| PUT | `/api/companies/recruiters/{id}/approval` | Approve, reject, or suspend recruiter |

### 4. PlacementService (`placementService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/placements` | List placement drives |
| GET | `/api/placements/{id}` | Drive details |
| POST | `/api/placements` | Create placement drive |
| PUT | `/api/placements/{id}` | Update/close/cancel/archive drive |
| DELETE | `/api/placements/{id}` | Archive drive |
| GET | `/api/placements/company/{companyId}` | Drives belonging to a company |

### 5. EligibilityService (`eligibilityService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/eligibility/{studentId}/{driveId}` | Evaluate single student against drive criteria |
| GET | `/api/eligibility/drive/{driveId}/students` | Preview eligible and ineligible cohorts |
| POST | `/api/eligibility/criteria` | Create criteria configuration |
| PUT | `/api/eligibility/criteria/{id}` | Update drive eligibility criteria |

### 6. ApplicationService (`applicationService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/applications` | Submit student application (validates eligibility & duplicates) |
| GET | `/api/applications` | List applications |
| GET | `/api/applications/{id}` | Fetch application + timeline history |
| GET | `/api/applications/student/{studentId}` | Student applications |
| GET | `/api/applications/drive/{driveId}` | Drive applicants |
| PUT | `/api/applications/{id}/status` | Update status (`Shortlisted`, `Rejected`, etc.) |
| PUT | `/api/applications/{id}/withdraw` | Student withdraw action |
| GET/POST/PUT | `/api/applications/test-results` | Aptitude & technical test score management |
| GET/POST/PUT | `/api/applications/interviews` | Interview scheduling & completion |
| GET/POST/PUT | `/api/applications/selection-results` | Final selections & offered package |

### 7. NotificationService (`notificationService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/notifications` | Fetch role/user notifications |
| PUT | `/api/notifications/{id}/read` | Mark single notification as read |
| PUT | `/api/notifications/read-all` | Mark all notifications as read |

### 8. Analytics (`analyticsService.js`)
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/analytics/overview` | Unique placed counts, placement %, package stats |
| GET | `/api/analytics/departments` | Department-wise placement breakdown |
| GET | `/api/analytics/companies` | Company-wise selections |
| GET | `/api/analytics/placement-trends` | Monthly applications & selections |
