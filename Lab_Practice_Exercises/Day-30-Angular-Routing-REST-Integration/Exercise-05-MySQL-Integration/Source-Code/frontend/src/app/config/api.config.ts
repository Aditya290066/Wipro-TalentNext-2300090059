/**
 * Centralized Spring Boot REST API endpoint configuration.
 * Default port is 8080. If Jenkins LTS occupies 8080, start the backend with:
 *   mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8151
 * and update API_BASE_URL below to http://localhost:8151/api/students.
 */
export const API_BASE_URL = 'http://localhost:8080/api/students';
