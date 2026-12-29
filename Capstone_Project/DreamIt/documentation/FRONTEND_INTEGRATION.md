# DreamIT — Frontend Integration Guide

The existing DreamIT React + Vite + Tailwind CSS v4 frontend preserves its exact light-theme design and supports toggling between **live backend mode** and **explicit local demo mode**:

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_USE_MOCK_API=false
```

## Key Changes Made
1. **[src/services/api.js](../src/services/api.js):**
   - Stores short-lived JWT access tokens **in memory** (`setAccessToken`, `getAccessToken`, `clearAccessToken`) — never in `localStorage`.
   - Sets `withCredentials: true` so `HttpOnly` refresh cookies are sent automatically.
   - Performs a single-flight `/api/auth/refresh` attempt on HTTP `401` to avoid infinite retry loops.
   - Surfaces real backend HTTP errors (`400`, `401`, `403`, `404`, `409`, `422`, `500`, `503`) with **no silent fallback to mock data**.
2. **[src/services/authService.js](../src/services/authService.js):**
   - Connects login, student registration, recruiter registration, `/api/auth/me`, and logout directly to `auth-service` via the gateway.
3. **[.env.example](../.env.example):**
   - Defaults to `VITE_USE_MOCK_API=false` and `VITE_API_BASE_URL=http://localhost:8080`.
