# Capstone Project — DreamIT

The existing **DreamIT — University Placement Management System** capstone project is preserved untouched at the workspace root (`../../../`):

- `../../../frontend/` — React 19 + Vite + Tailwind CSS v4 frontend
- `../../../backend/` — 9 Spring Boot `3.4.5` + Spring Cloud `2024.0.1` microservices (`discovery-server`, `api-gateway`, `auth-service`, `student-service`, `company-service`, `placement-service`, `eligibility-service`, `application-service`, `notification-service`)
- `../../../database/` — SQL scripts (`create-databases.sql`, `schema.sql`, `sample-data.sql`)
- `../../../postman/` — Importable Postman collection & local environment
- `../../../docker-compose.yml` — Full Docker Compose stack (MySQL 8.4 + Kafka KRaft + 9 services)

Per lab instructions, no existing DreamIT files were overwritten or modified. When publishing `Wipro-TalentNext-Phase-2` as a standalone GitHub repository, copy the DreamIT files (excluding `node_modules/`, `dist/`, `target/`, and `.env`) into this `Capstone_Project/DreamIT/` folder.
