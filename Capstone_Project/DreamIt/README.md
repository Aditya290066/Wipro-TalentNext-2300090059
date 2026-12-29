# DreamIT — University Placement Management System

**Tagline:** *Connecting Talent with Opportunities.*

## Project Introduction
DreamIT is a clean, minimal, enterprise-style **frontend-only** University Placement Management System built as a final capstone project using React.js, Vite, Tailwind CSS v4, Axios, React Router DOM, Lucide React, Recharts, and LocalStorage persistence. It connects students, placement officers (admins), and recruiters through a unified placement lifecycle workflow and is architected for future Spring Boot microservices integration.

> **Important Scope Notice:** This repository contains **only the frontend application**. Authentication (JWT), database persistence (MySQL), event streaming (Kafka), service discovery (Eureka), API Gateway, and Resilience4j circuit breakers are **not implemented** here. All workflows run locally against a centralized mock data store persisted in `localStorage`.

## Problem Statement
Campus placement teams often coordinate student verification, eligibility checks, company drives, test scores, interviews, and offer reporting across disconnected spreadsheets and email threads. DreamIT centralizes these workflows into one accessible, auditable, light-themed portal.

## Project Objectives
- Provide dedicated role-based portals for **Students**, **Placement Officers (Admin)**, and **Recruiters**.
- Automate placement eligibility evaluation (CGPA, 10th/12th percentages, active backlogs, department, graduation year, academic verification).
- Maintain a single shared dataset so actions in one portal immediately reflect across all others.
- Offer an Axios service layer ready to connect directly to future Spring Boot REST microservices.

## Functional Modules
1. Public Landing Page & Branding
2. Simulated Authentication & Registration (Student & Pending Recruiter Approval)
3. Student Profile & Academic Verification
4. Placement Drive Discovery & Automatic Eligibility Checker
5. Application Lifecycle & Visual Progress Timeline
6. Aptitude & Technical Test Results
7. Interview Scheduling (List & Calendar Views)
8. Final Selection Results & In-App Notifications
9. Placement Officer Analytics & CSV Export

## Technology Stack
- **UI & Build:** React 19, Vite 6, JavaScript (JSX), Tailwind CSS v4
- **Routing & State:** React Router DOM v7, React Context API (`AuthContext`, `AppDataContext`)
- **HTTP Layer:** Axios (configured for future Bearer JWT & Spring Cloud Gateway)
- **Visualizations & Icons:** Recharts (muted colors), Lucide React
- **Feedback:** React Hot Toast
- **Testing:** Vitest, React Testing Library, jsdom

## Folder Structure
```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── charts/        # Minimal Recharts visualizations
│   │   ├── common/        # Logo, Button, Modal (<dialog>), Card, StatCard, Tabs, Timeline, etc.
│   │   ├── forms/         # Accessible FormField, SearchBar, TagInput, FileUpload
│   │   └── tables/        # Semantic sortable DataTable
│   ├── context/           # AuthContext, AppDataContext
│   ├── layouts/           # PublicLayout, DashboardLayout, Student/Admin/Recruiter layouts
│   ├── mocks/             # mockData.js, mockStore.js, mockApi.js
│   ├── pages/
│   │   ├── admin/         # Admin dashboard, CRUD, eligibility, analytics
│   │   ├── auth/          # Login, Student/Recruiter register, forgot/reset password
│   │   ├── common/        # Shared Notifications & Settings pages
│   │   ├── errors/        # Unauthorized & 404 pages
│   │   ├── public/        # Landing page
│   │   ├── recruiter/     # Recruiter dashboard & company profile
│   │   └── student/       # Student dashboard, profile, academics, drives, apps, tests, interviews
│   ├── routes/            # AppRoutes.jsx, ProtectedRoute.jsx
│   ├── services/          # api.js + 8 microservice-aligned service modules
│   ├── tests/             # Vitest unit & component test suites
│   ├── utils/             # constants, eligibility, validation, analytics, formatters
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── documentation/
│   ├── FRONTEND_API_CONTRACT.md
│   ├── FRONTEND_ARCHITECTURE.md
│   └── DEMONSTRATION_GUIDE.md
├── .env.example
├── package.json
└── vite.config.js
```

## Installation & Scripts
```bash
cd frontend
npm install
npm run dev      # Start local dev server (http://localhost:5173)
npm run build    # Create production build in frontend/dist/
npm run test     # Run Vitest suite once (non-interactive)
```

## Environment Configuration
Copy `.env.example` to `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_USE_MOCK_API=true
```
When `VITE_USE_MOCK_API=false`, service modules invoke the Axios client against `VITE_API_BASE_URL` and surface HTTP errors without silently falling back to mock data.

## Public Demo Credentials
All accounts below are **fictional demonstration accounts** (passwords are verified in-memory and never stored in `localStorage`):

| Role | Email | Password | Notes |
| --- | --- | --- | --- |
| Student (Eligible) | `student@dreamit.com` | `Student@123` | CGPA 9.02, CSE, Verified |
| Student (Ineligible Demo) | `ineligible@dreamit.com` | `Student@123` | CGPA 6.50, IT, below 7.0 cutoff |
| Placement Officer / Admin | `admin@dreamit.com` | `Admin@123` | Full administration access |
| Recruiter | `recruiter@dreamit.com` | `Recruiter@123` | Microsoft University Hiring |

## Mock Data Architecture
The centralized dataset (`src/mocks/mockData.js`) seeds **30 students, 10 companies, 12 placement drives, 30 applications, 16 test results, 11 interviews, 14 selection records, and 20 notifications** using dates relative to today. Non-sensitive state persists in `localStorage` under a versioned key (`dreamit_mock_store_v1`). You can reset the dataset anytime from **Settings → Reset Demo Data**.

## Future Backend Integration
See [FRONTEND_API_CONTRACT.md](./documentation/FRONTEND_API_CONTRACT.md) and [FRONTEND_ARCHITECTURE.md](./documentation/FRONTEND_ARCHITECTURE.md) for the proposed Spring Boot REST endpoints and seven-microservice topology (`AuthService`, `StudentService`, `CompanyService`, `PlacementService`, `EligibilityService`, `ApplicationService`, `NotificationService`).

## Known Limitations
- Authentication and route protection are simulated client-side for demonstration only.
- Password recovery email delivery, secure hashing, and real JWT sessions require backend services.
- Uploaded resumes are previewed locally in the browser and not uploaded to cloud storage.
- Company names, placement figures, and packages are illustrative fictional records.

## Application Screenshots

Captured live from the running DreamIT frontend (`http://127.0.0.1:5173`) using built-in fictional demo accounts.

### Landing Page & Login
<table>
  <tr>
    <td align="center" width="50%">
      <strong>Landing Page</strong>
      <br>
      <img src="./screenshots/01-landing-page.png" alt="DreamIT Landing Page" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Login Page</strong>
      <br>
      <img src="./screenshots/02-login-page.png" alt="DreamIT Login Page" width="100%">
    </td>
  </tr>
</table>

### Student Portal — Dashboard
![DreamIT Student Dashboard](./screenshots/03-student-dashboard.png)

### Student Portal — Placement Drives & Eligibility
![DreamIT Placement Drives](./screenshots/04-student-drives.png)

### Placement Officer (Admin) Portal — Dashboard
![DreamIT Admin Dashboard](./screenshots/05-admin-dashboard.png)

### Placement Officer (Admin) Portal — Analytics
![DreamIT Admin Analytics](./screenshots/06-admin-analytics.png)

### Recruiter Portal — Dashboard
![DreamIT Recruiter Dashboard](./screenshots/07-recruiter-dashboard.png)
