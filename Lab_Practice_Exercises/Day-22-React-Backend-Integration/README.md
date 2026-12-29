# Day 22 — React Backend Integration

**Module:** React and Node.js

## Aim

Connect a React 18 frontend to a real Spring Boot 3.4.5 + MySQL REST backend with CORS, CRUD, live search, loading indicators, and error handling.

## Technologies Used

React 18.3, Vite 6, Fetch API, Java 21, Spring Boot 3.4.5, Spring Data JPA, MySQL 9.3.0, Postman

## Concepts Covered

`fetch`, `VITE_API_BASE_URL`, CORS (`localhost:5173`), Bean Validation, real backend `/search`, loading/success/error UI (zero mock fallback)

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — API Integration | [Exercise-01-API-Integration/](./Exercise-01-API-Integration) | [Source-Code/](./Exercise-01-API-Integration/Source-Code) |
| Exercise 02 — Add Student | [Exercise-02-Add-Student/](./Exercise-02-Add-Student) | [Source-Code/](./Exercise-02-Add-Student/Source-Code) |
| Exercise 03 — View Students | [Exercise-03-View-Students/](./Exercise-03-View-Students) | [Source-Code/](./Exercise-03-View-Students/Source-Code) |
| Exercise 04 — React Mini Project | [Exercise-04-React-Mini-Project/](./Exercise-04-React-Mini-Project) | [Source-Code/](./Exercise-04-React-Mini-Project/Source-Code) |

## Implementation Summary

Full-stack mini-project (`Exercise-04-React-Mini-Project/Source-Code/{frontend,backend}`) connected to `wipro_day22_student` with reference modules (`studentApi.js`, `StudentForm.jsx`, `StudentTable.jsx`) extracted under Exercises 01–03, SQL scripts, and Postman collection.

## Supporting Files

- Database script: [`Database/01-schema.sql`](./Database/01-schema.sql)
- Database script: [`Database/02-sample-data.sql`](./Database/02-sample-data.sql)
- Database script: [`Database/03-verification-queries.sql`](./Database/03-verification-queries.sql)
- Postman collection: [`Postman/Day-22-React-SpringBoot-Student-API.postman_collection.json`](./Postman/Day-22-React-SpringBoot-Student-API.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No day-specific screenshots are currently saved for this day. The image file(s) present in this day's `Screenshots/` folders are identical copies of earlier days' captures (preserved untouched and intentionally **not** embedded here to avoid mislabeling):
> - `Screenshot 2026-12-29 at 10.02.23 PM.png` — matches Day 20 Exercise 01 — Student Management Portal (state-based page navigation)
>
> Capture and save dedicated screenshots for this day inside the corresponding `Screenshots/` folders before final review.

## Result

Full-stack React + Spring Boot + MySQL integration, SQL scripts, and Postman collection are implemented cleanly.

## Navigation

[Back to Main README](../../README.md) | [Previous Day (21)](../Day-21-Routing-Transitions-NodeJS/README.md) | [Next Day (23)](../Day-23-TypeScript-Fundamentals/README.md)
