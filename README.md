# Studysystem - Hệ thống học DevOps 70 ngày

Công nghệ: Spring Boot (Java 21) + React (Vite) + PostgreSQL 16.

## Cấu trúc
```
Studysystem/
├── docs/source/        # ĐẶT TÀI LIỆU DEVOPS CỦA BẠN VÀO ĐÂY
├── analysis/           # outline.md, roadmap.md, coverage matrix (agent tạo)
├── content/            # nội dung bài học nguồn (JSON/Markdown) để seed vào database
├── backend/            # Spring Boot API
├── frontend/           # React app
├── docker-compose.yml  # PostgreSQL
├── PROMPT_AGENT.md     # prompt giao cho agent
├── ASSUMPTIONS.md
└── PROGRESS.md
```

## Bắt đầu
1. Chép tài liệu học vào `docs/source/`.
2. Mở agent tại thư mục `Studysystem/`, dán nội dung `PROMPT_AGENT.md`.
3. Sau khi agent dựng xong, chạy:
```bash
cp .env.example .env
docker compose up -d db          # PostgreSQL
cd backend && ./mvnw spring-boot:run   # API cổng 8080
cd frontend && npm install && npm run dev   # giao diện cổng 5173
```
(Lệnh chính xác sẽ được agent cập nhật lại trong README khi hoàn thành.)
