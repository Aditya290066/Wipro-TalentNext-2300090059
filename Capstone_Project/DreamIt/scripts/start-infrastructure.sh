#!/usr/bin/env bash
set -euo pipefail
echo "Starting DreamIT infrastructure (MySQL 8.4 + Apache Kafka KRaft + Kafka UI)..."
docker compose -f docker-compose.dev.yml up -d
echo "Infrastructure started. Check status with: docker compose -f docker-compose.dev.yml ps"
