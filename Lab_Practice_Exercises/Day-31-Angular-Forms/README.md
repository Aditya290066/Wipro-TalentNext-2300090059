# Day 31 — Angular Forms

**Module:** TypeScript and Angular

## Aim

Build Template-Driven and Reactive Angular registration forms with full validation rules, inline error messages, and Spring Boot + MySQL submission.

## Technologies Used

Angular 19.2, `FormsModule`, `ReactiveFormsModule`, `HttpClient`, Java 21, Spring Boot 3.4.5, MySQL 9.3.0, Postman

## Concepts Covered

`ngForm`, `ngModel`, `FormBuilder`, `FormGroup`, `Validators` (`required`, `minLength`, `email`, `pattern`, `min`, `max`), server `fieldErrors`

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — Template Driven Forms | [Exercise-01-Template-Driven-Forms/](./Exercise-01-Template-Driven-Forms) | [Source-Code/](./Exercise-01-Template-Driven-Forms/Source-Code) |
| Exercise 02 — Reactive Forms | [Exercise-02-Reactive-Forms/](./Exercise-02-Reactive-Forms) | [Source-Code/](./Exercise-02-Reactive-Forms/Source-Code) |
| Exercise 03 — Validation | [Exercise-03-Validation/](./Exercise-03-Validation) | Conceptual / shared project |
| Exercise 04 — Validation Messages | [Exercise-04-Validation-Messages/](./Exercise-04-Validation-Messages) | Conceptual / shared project |
| Exercise 05 — Backend Integration | [Exercise-05-Backend-Integration/](./Exercise-05-Backend-Integration) | [Source-Code/](./Exercise-05-Backend-Integration/Source-Code) |

## Implementation Summary

Includes standalone Template-Driven (Ex 01) and Reactive (Ex 02) Angular apps, plus a combined full-stack app under `Exercise-05-Backend-Integration/Source-Code/{frontend,backend}` saving form submissions to `wipro_day31_student` with `formType` tracking.

## Supporting Files

- Database script: [`Database/01-schema.sql`](./Database/01-schema.sql)
- Database script: [`Database/02-sample-data.sql`](./Database/02-sample-data.sql)
- Database script: [`Database/03-verification-queries.sql`](./Database/03-verification-queries.sql)
- Postman collection: [`Postman/Day-31-Angular-Forms-Student-API.postman_collection.json`](./Postman/Day-31-Angular-Forms-Student-API.postman_collection.json)

## Output Screenshots

> **Screenshot Status:** No screenshots are currently saved inside this day's `Screenshots/` folders. Capture and place genuine output screenshots there before final review.

## Result

Template-driven, Reactive, and full-stack form submissions are implemented cleanly (screenshots pending manual capture).

## Navigation

[Back to Main README](../../README.md) | [Previous Day (30)](../Day-30-Angular-Routing-REST-Integration/README.md) | [Next Day (32)](../Day-32-Angular-Material-Evaluation/README.md)
