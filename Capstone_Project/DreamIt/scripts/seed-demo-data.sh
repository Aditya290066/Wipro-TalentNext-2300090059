#!/usr/bin/env bash
set -euo pipefail
echo "Seeding DreamIT SQL reference data (requires running MySQL)..."
MYSQL_HOST="${MYSQL_HOST:-127.0.0.1}"
MYSQL_PORT="${MYSQL_PORT:-3306}"
MYSQL_USER="${DB_USERNAME:-root}"
mysql -h "$MYSQL_HOST" -P "$MYSQL_PORT" -u "$MYSQL_USER" -p < database/create-databases.sql
mysql -h "$MYSQL_HOST" -P "$MYSQL_PORT" -u "$MYSQL_USER" -p < database/sample-data.sql
echo "Done."
