#!/usr/bin/env bash
set -euo pipefail
if [ -d logs ]; then
  for pidfile in logs/*.pid; do
    [ -e "$pidfile" ] || continue
    pid=$(cat "$pidfile")
    if kill -0 "$pid" 2>/dev/null; then
      echo "Stopping PID $pid ($pidfile)"
      kill "$pid"
    fi
    rm -f "$pidfile"
  done
fi
echo "Backend stop complete."
