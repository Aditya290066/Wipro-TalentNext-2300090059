#!/usr/bin/env bash
set -euo pipefail
GATEWAY_PORT="${GATEWAY_PORT:-8080}"
echo "Checking DreamIT service health endpoints..."
for pair in \
  "discovery-server:8761" \
  "api-gateway:${GATEWAY_PORT}" \
  "auth-service:8081" \
  "student-service:8082" \
  "company-service:8083" \
  "placement-service:8084" \
  "eligibility-service:8085" \
  "application-service:8086" \
  "notification-service:8087"
do
  name="${pair%%:*}"
  port="${pair##*:}"
  status=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:${port}/actuator/health" || echo "000")
  printf "  %-22s port %-5s -> HTTP %s\n" "$name" "$port" "$status"
done
