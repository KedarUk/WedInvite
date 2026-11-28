#!/usr/bin/env sh
set -eu
ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
if [ ! -f "$ROOT/backend/.env" ]; then
  echo "Create backend/.env from backend/.env.example first." >&2
  exit 1
fi
set -a
. "$ROOT/backend/.env"
set +a
cd "$ROOT/backend"
exec mvn spring-boot:run
