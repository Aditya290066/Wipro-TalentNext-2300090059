# Day 30 — Angular Routing and REST Integration

**Module:** TypeScript and Angular

## Aim

Integrate Angular 19 routing (`/home`, `/students`, `/students/:id`, `/add-student`) and `HttpClient` with a Spring Boot + MySQL REST API.

## Technologies Used

Angular 19.2, Angular Router, `HttpClient`, Java 21, Spring Boot 3.4.5, Spring Data JPA, MySQL 9.3.0, Postman

## Concepts Covered

`RouterLink`, `RouterOutlet`, `ActivatedRoute.paramMap`, `provideHttpClient()`, CORS (`localhost:4200`), loading spinners, error banners

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Routes | [Exercise-01-Routes/](./Exercise-01-Routes) | [Source-Code/](./Exercise-01-Routes/Source-Code) |
| Exercise 02 — Navigation | [Exercise-02-Navigation/](./Exercise-02-Navigation) | Conceptual / shared project |
| Exercise 03 — Route Parameters | [Exercise-03-Route-Parameters/](./Exercise-03-Route-Parameters) | Conceptual / shared project |
| Exercise 04 — HttpClient | [Exercise-04-HttpClient/](./Exercise-04-HttpClient) | Conceptual / shared project |
| Exercise 05 — MySQL Integration | [Exercise-05-MySQL-Integration/](./Exercise-05-MySQL-Integration) | [Source-Code/](./Exercise-05-MySQL-Integration/Source-Code) |
| Exercise 06 — Loading Error Handling | [Exercise-06-Loading-Error-Handling/](./Exercise-06-Loading-Error-Handling) | Conceptual / shared project |

## Implementation Summary

Full-stack app under `Exercise-05-MySQL-Integration/Source-Code/{frontend,backend}` backed by `wipro_day30_student` (plus route snapshot in `Exercise-01-Routes/Source-Code/app.routes.ts`), SQL scripts, and Postman collection. No mock data fallback is used.

## Supporting Files

- Database script: [`Database/01-schema.sql`](./Database/01-schema.sql)
- Database script: [`Database/02-sample-data.sql`](./Database/02-sample-data.sql)
- Database script: [`Database/03-verification-queries.sql`](./Database/03-verification-queries.sql)
- Postman collection: [`Postman/Day-30-Angular-REST-Student-API.postman_collection.json`](./Postman/Day-30-Angular-REST-Student-API.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No screenshots are currently saved inside this day's `Screenshots/` folders. Capture and place genuine output screenshots there before final review.

## Result

Full Angular routing + Spring Boot + MySQL integration is implemented cleanly (screenshots pending manual capture).

## Navigation

[Back to Main README](../../README.md) | [Previous Day (29)](../Day-29-Angular-Services-DI/README.md) | [Next Day (31)](../Day-31-Angular-Forms/README.md)
