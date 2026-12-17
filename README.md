# DevOps Study System — Lộ trình 70 ngày

Website học tập DevOps thực chiến 70 ngày (16 Module: `M01`–`M16`, 70 ngày học/ôn tập/mini-project/capstone/thi cuối khóa), xây dựng trên **Spring Boot (Java 21) + PostgreSQL 16 + React (Vite + Tailwind)**.

## Cấu trúc thư mục
```text
Study System/
├── analysis/             # outline.md, roadmap.md, coverage-matrix.md
├── content/
│   ├── modules.json      # Danh sách 16 module (M01-M16)
│   └── days/             # day-01.json .. day-70.json
├── scripts/
│   └── validate_content.mjs  # Kiểm tra schema & enum trước khi seed
├── backend/              # Spring Boot 3.4 API + Flyway + ContentSeeder
├── frontend/             # React + Vite + Mermaid + KaTeX + Prism/Shiki
├── docker-compose.yml    # PostgreSQL (db) + full stack (backend, frontend)
├── ASSUMPTIONS.md        # Giả định & quy tắc chi phí lab
└── PROGRESS.md           # Tiến độ hoàn thành các giai đoạn
```

---

## 1. Chạy toàn bộ bằng Docker (Khuyến nghị)

Yêu cầu: **Docker Desktop** đang chạy.

```powershell
cd "Study System"
docker compose --profile full up -d --build
```

- **Giao diện Web**: http://localhost:3005
- **Backend API**: http://localhost:8088 (hoặc qua Nginx proxy tại `http://localhost:3005/api/...`)
- **PostgreSQL**: `localhost:5433` (user/pass/db: `studysystem`)

---

## 2. Chạy chế độ Dev (Local)

1. **Khởi động PostgreSQL**:
   ```powershell
   cd "Study System"
   docker compose up -d db
   ```
2. **Chạy Backend** (yêu cầu JDK 21+):
   ```powershell
   cd "Study System\backend"
   mvn spring-boot:run
   ```
3. **Chạy Frontend** (yêu cầu Node.js 20+):
   ```powershell
   cd "Study System\frontend"
   npm install
   npm run dev
   ```

---

## 3. Thêm/Sửa bài học & Reseed Database

1. Chỉnh sửa hoặc thêm file trong `content/days/day-XX.json` (giữ đúng enum: `type` của ngày `learn|review|project|capstone|exam`; `level` bài tập `basic|medium|advanced|debug|scenario|project|weekly`).
2. Chạy kiểm tra hợp lệ toàn bộ 70 file:
   ```powershell
   node "Study System\scripts\validate_content.mjs"
   ```
3. Nạp lại dữ liệu vào PostgreSQL (không làm mất tiến độ học tập đã lưu):
   ```powershell
   Invoke-RestMethod -Method Post -Uri http://localhost:3005/api/admin/reseed
   ```

---

## 4. Backup & Restore Tiến độ / Database

### Backup & Restore tiến độ học (JSON qua API hoặc giao diện Dashboard)
- **Export tiến độ**:
  ```powershell
  Invoke-RestMethod -Uri http://localhost:3005/api/progress/export | ConvertTo-Json -Depth 10 | Out-File progress-backup.json -Encoding utf8
  ```
- **Import tiến độ**:
  ```powershell
  $body = Get-Content progress-backup.json -Raw
  Invoke-RestMethod -Method Post -Uri http://localhost:3005/api/progress/import -ContentType "application/json" -Body $body
  ```

### Backup & Restore toàn bộ PostgreSQL
```powershell
# Backup
docker exec studysystem-db pg_dump -U studysystem -Fc studysystem > studysystem.dump

# Restore
Get-Content studysystem.dump -Raw | docker exec -i studysystem-db pg_restore -U studysystem -d studysystem --clean --if-exists
```

---

## 5. Chạy kiểm thử tự động

- **Backend Unit + Integration Test (Testcontainers `postgres:16`)**:
  ```powershell
  cd "Study System\backend"
  mvn verify "-Dapi.version=1.44" "-Duser.timezone=UTC"
  ```
- **Frontend Production Build**:
  ```powershell
  cd "Study System\frontend"
  npm run build
  ```
