#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-./backups}"
CONTAINER_NAME="${DB_CONTAINER:-studysystem-prod-db}"
DB_USER="${POSTGRES_USER:-studysystem}"
DB_NAME="${POSTGRES_DB:-studysystem}"
RETENTION_DAYS="${RETENTION_DAYS:-7}"

mkdir -p "$BACKUP_DIR"
STAMP=$(date +%Y%m%d-%H%M%S)
OUT_FILE="${BACKUP_DIR}/studysystem-${STAMP}.dump"

echo "[1/3] Backing up PostgreSQL from ${CONTAINER_NAME}..."
docker exec "$CONTAINER_NAME" pg_dump -U "$DB_USER" -Fc "$DB_NAME" > "$OUT_FILE"

if [ ! -s "$OUT_FILE" ]; then
  echo "ERROR: Backup file is empty: $OUT_FILE" >&2
  rm -f "$OUT_FILE"
  exit 1
fi

sha256sum "$OUT_FILE" > "${OUT_FILE}.sha256"
echo "[2/3] Created backup: $OUT_FILE ($(du -h "$OUT_FILE" | cut -f1))"

echo "[3/3] Pruning backups older than ${RETENTION_DAYS} days..."
find "$BACKUP_DIR" -type f -name "studysystem-*.dump*" -mtime "+${RETENTION_DAYS}" -delete
echo "Backup completed successfully."
