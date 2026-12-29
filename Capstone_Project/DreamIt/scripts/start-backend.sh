#!/usr/bin/env bash
set -euo pipefail
export JAVA_HOME="${JAVA_HOME:-/opt/homebrew/opt/openjdk@21}"
echo "Using JAVA_HOME=$JAVA_HOME"
mkdir -p logs
SERVICES=(discovery-server auth-service student-service company-service placement-service eligibility-service application-service notification-service api-gateway)
for svc in "${SERVICES[@]}"; do
  echo "Starting $svc..."
  (cd "backend/$svc" && mvn -q spring-boot:run > "../../logs/$svc.log" 2>&1 & echo $! > "../../logs/$svc.pid")
  sleep 2
done
echo "All services launching. Logs are in ./logs/"
