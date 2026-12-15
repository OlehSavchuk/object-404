#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
PORT=8988
echo "⚡ Launching VYRIY: Chronicles of Kyivan Rus' on http://localhost:${PORT} ..."
python3 -m http.server "${PORT}" &
SERVER_PID=$!
trap "kill ${SERVER_PID} 2>/dev/null || true" EXIT
sleep 0.5
if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "http://localhost:${PORT}" >/dev/null 2>&1 || true
fi
wait "${SERVER_PID}"
