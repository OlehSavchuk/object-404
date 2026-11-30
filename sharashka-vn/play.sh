#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
PORT="${1:-8404}"
echo "Starting OBJECT-404: My Nuclear Bimba Can't Be This Cute! at http://localhost:${PORT}"
if command -v xdg-open >/dev/null 2>&1; then
  (sleep 1 && xdg-open "http://localhost:${PORT}") >/dev/null 2>&1 &
fi
exec python3 -m http.server "${PORT}"
