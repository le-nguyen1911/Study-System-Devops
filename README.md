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

---

## 6. Triển khai lên môi trường Production (VPS / Cloud Server)

Hệ thống đã cấu hình sẵn `docker-compose.prod.yml` (non-root container, Docker `HEALTHCHECK`, Nginx `gzip` + cache tĩnh + security headers, log rotation, giới hạn RAM, và tùy chọn **Caddy HTTPS tự động**):

1. **Chuẩn bị biến môi trường Production**:
   ```bash
   cd "Study System"
   cp .env.prod.example .env.prod
   # Sửa POSTGRES_PASSWORD, DOMAIN_NAME, CORS_ALLOWED_ORIGINS trong .env.prod
   ```
2. **Chạy Production Stack (HTTP cổng 80 hoặc `HTTP_PORT` trong `.env.prod`)**:
   ```bash
   docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
   ```
3. **Nếu có Domain riêng và muốn bật HTTPS tự động (Let's Encrypt qua Caddy)**:
   - Trỏ DNS bản ghi `A` của domain về IP VPS.
   - Đặt `HTTP_PORT=8081` trong `.env.prod` (hoặc chạy trực tiếp Caddy ở `80/443`):
   ```bash
   docker compose -f docker-compose.prod.yml --env-file .env.prod --profile https up -d --build
   ```
4. **Cập nhật & Backup định kỳ trên Production**:
   - Deploy/cập nhật không mất dữ liệu: `bash scripts/prod-deploy.sh`
   - Backup PostgreSQL (tự giữ 7 ngày gần nhất): `bash scripts/prod-backup.sh`

---

## 7. Deploy Cloud Miễn phí (Neon + Render + Vercel)
Xem hướng dẫn chi tiết từng bước tại [DEPLOY_CLOUD.md](DEPLOY_CLOUD.md) (sử dụng `render.yaml`, `Dockerfile.render`, `frontend/vercel.json`, và `VITE_API_URL`).

