#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="${ENV_FILE:-.env.prod}"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"

if [ ! -f "$ENV_FILE" ]; then
  echo "ERROR: $ENV_FILE not found. Run: cp .env.prod.example $ENV_FILE and update POSTGRES_PASSWORD." >&2
  exit 1
fi

echo "[1/4] Validating content JSON..."
if command -v node >/dev/null 2>&1; then
  node ./scripts/validate_content.mjs
fi

echo "[2/4] Building & starting production containers..."
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" up -d --build

echo "[3/4] Waiting for backend healthcheck..."
for i in $(seq 1 30); do
  if docker exec studysystem-prod-backend curl -fsS http://127.0.0.1:8088/api/health >/dev/null 2>&1; then
    echo "Backend is healthy!"
    break
  fi
  sleep 2
done

echo "[4/4] Reseeding content idempotently..."
docker exec studysystem-prod-backend curl -fsS -X POST http://127.0.0.1:8088/api/admin/reseed
echo ""
echo "Production deploy complete!"
