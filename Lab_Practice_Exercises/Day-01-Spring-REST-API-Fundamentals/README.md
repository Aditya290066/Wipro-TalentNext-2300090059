# Day 01 — Spring REST API Fundamentals

**Module:** Backend Development

## Aim

Build and test a Student Management REST API using Spring Boot and an in-memory `ArrayList` with proper HTTP status codes and Postman testing.

## Technologies Used

Java 21, Maven, Spring Boot 3.4.5, Spring Web, MockMvc, Postman

## Concepts Covered

`@RestController`, HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), `@PathVariable`, `@RequestBody`, `ResponseEntity`, status codes (`200`, `201`, `404`, `409`), Postman Collection v2.1

## Individual Exercises

| Exercise | Folder | Source Code |
| --- | --- | --- |
| Exercise 01 — REST CRUD | [Exercise-01-REST-CRUD/](./Exercise-01-REST-CRUD) | [Source-Code/](./Exercise-01-REST-CRUD/Source-Code) |
| Exercise 02 — Postman Testing | [Exercise-02-Postman-Testing/](./Exercise-02-Postman-Testing) | Conceptual / shared project |

## Implementation Summary

Implements an in-memory Student CRUD REST API (`studentId`, `studentName`, `department`, `email`, `marks`) in `StudentController` with explicit `ResponseEntity` status handling (`201 Created`, `409 Conflict` for duplicate ID, `404 Not Found` for missing ID). Includes ordered `MockMvc` tests and an importable Postman Collection v2.1 with `pm.test` assertions.

## Supporting Files

- Postman collection: [`Postman/Day-01-Student-REST-CRUD.postman_collection.json`](./Postman/Day-01-Student-REST-CRUD.postman_collection.json)

## Output Screenshots

### Day 01 Verification Outputs

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Postman `DELETE` Request & Response</strong>
      <br>
      <img src="./ScreenShort/Delete.png" alt="Postman `DELETE` Request & Response" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Postman `GET` Request & Response</strong>
      <br>
      <img src="./ScreenShort/Get.png" alt="Postman `GET` Request & Response" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Postman `PUT` Request & Response</strong>
      <br>
      <img src="./ScreenShort/PUT.png" alt="Postman `PUT` Request & Response" width="100%">
    </td>
    <td align="center" width="50%">
      <strong>Postman `POST` Request & Response</strong>
      <br>
      <img src="./ScreenShort/Post.png" alt="Postman `POST` Request & Response" width="100%">
    </td>
  </tr>
</table>

## Result

Successfully implemented and verified in-memory REST CRUD endpoints with Postman screenshots covering `POST`, `GET`, `PUT`, and `DELETE` operations.

## Navigation

[Back to Main README](../../README.md) | [Next Day (02)](../Day-02-Spring-Data-JPA-Database-Connectivity/README.md)
