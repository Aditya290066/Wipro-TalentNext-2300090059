# DreamIT — JWT Authentication & Authorization

```mermaid
sequenceDiagram
  actor User
  participant FE as React Frontend
  participant GW as API Gateway
  participant AUTH as AuthService
  participant SVC as Business Service

  User->>FE: Submit email + password
  FE->>GW: POST /api/auth/login
  GW->>AUTH: Forward request
  AUTH->>AUTH: Verify BCrypt hash & accountStatus
  AUTH-->>FE: 200 OK (accessToken in JSON + HttpOnly refresh cookie)
  FE->>GW: GET /api/students/me (Authorization: Bearer <JWT>)
  GW->>AUTH: Fetch public RSA JWKS (/.well-known/jwks.json)
  GW->>GW: Verify RSA-2048 signature & expiry
  GW->>SVC: Forward request
  SVC->>SVC: Enforce @PreAuthorize & ownership checks
  SVC-->>FE: 200 OK
```

- **Signing Algorithm:** RSA-2048 (`NimbusJwtEncoder` / `NimbusJwtDecoder` via Spring Security OAuth2 Resource Server).
- **Access Token:** Short-lived (15 min), stored strictly in JS memory (`src/services/api.js`), never `localStorage`.
- **Refresh Token:** Opaque 48-byte token stored SHA-256 hashed in `refresh_tokens`, delivered as an `HttpOnly`, `SameSite=Lax` cookie, rotated on every `/api/auth/refresh`.
- **Password Storage:** BCrypt (`BCryptPasswordEncoder`).
- **Role Enforcement:** `STUDENT`, `ADMIN`, `RECRUITER`. Pending/rejected/suspended recruiters cannot obtain tokens.
